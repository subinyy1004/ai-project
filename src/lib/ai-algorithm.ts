import { CalendarEvent, User, AttendeeAvailability, Recommendation, AttendeeStatus, MoveableStatus, UserProfile } from "./types";
import { generateId, addMinutes } from "./utils";

function getHour(date: Date): number {
  return date.getHours() + date.getMinutes() / 60;
}

function getDayOfWeek(date: Date): number {
  return date.getDay();
}

function isWithinWorkingHours(start: Date, end: Date, profile: UserProfile): boolean {
  const whStart = profile.workingHours.start;
  const whEnd = profile.workingHours.end;
  const startHour = getHour(start);
  const endHour = getHour(end);
  const [sh, sm] = whStart.split(":").map(Number);
  const [eh, em] = whEnd.split(":").map(Number);
  const whStartHour = sh + sm / 60;
  const whEndHour = eh + em / 60;
  return startHour >= whStartHour && endHour <= whEndHour;
}

function hasOverlap(
  start: Date,
  end: Date,
  eventStart: Date,
  eventEnd: Date
): boolean {
  return start < eventEnd && end > eventStart;
}

function isFocusBlock(start: Date, end: Date, profile: UserProfile): boolean {
  return profile.focusBlocks.some(
    (fb) => start < fb.end && end > fb.start
  );
}

function getAttendeeStatus(
  userId: string,
  start: Date,
  end: Date,
  events: CalendarEvent[],
  profiles: Map<string, UserProfile>
): { status: AttendeeStatus; reason: string; moveableEvents: CalendarEvent[] } {
  const profile = profiles.get(userId);
  if (!profile) return { status: "available", reason: "프로필 정보 없음", moveableEvents: [] };

  if (!isWithinWorkingHours(start, end, profile)) {
    return { status: "difficult", reason: "근무 시간 외", moveableEvents: [] };
  }

  if (isFocusBlock(start, end, profile)) {
    return { status: "difficult", reason: "집중 업무", moveableEvents: [] };
  }

  const userEvents = events.filter((e) => e.userId === userId);
  const moveableEvents: CalendarEvent[] = [];
  const conflictingFixed: CalendarEvent[] = [];

  for (const event of userEvents) {
    if (hasOverlap(start, end, event.start, event.end)) {
      if (event.moveable === "moveable") {
        moveableEvents.push(event);
      } else {
        conflictingFixed.push(event);
      }
    }
  }

  if (moveableEvents.length > 0 && conflictingFixed.length === 0) {
    return {
      status: "adjustable",
      reason: `기존 회의(${moveableEvents.map(e => e.title).join(", ")}) 이동 가능`,
      moveableEvents,
    };
  }

  if (conflictingFixed.length > 0) {
    return {
      status: "difficult",
      reason: `고정 일정(${conflictingFixed.map(e => e.title).join(", ")})`,
      moveableEvents: [],
    };
  }

  if (moveableEvents.length > 0) {
    return {
      status: "adjustable",
      reason: "일정 이동 가능",
      moveableEvents,
    };
  }

  return { status: "available", reason: "편하게 가능", moveableEvents: [] };
}

function calculateTimeScore(start: Date, profiles: Map<string, UserProfile>): number {
  const hour = getHour(start);
  const dayOfWeek = getDayOfWeek(start);

  const preferredHours = Array.from(profiles.values())
    .flatMap((p) => p.preferredMeetingTimes)
    .map((t) => parseInt(t.split(":")[0]));

  if (preferredHours.length === 0) return 0.5;

  const avgPreferredHour =
    preferredHours.reduce((a, b) => a + b, 0) / preferredHours.length;

  const diff = Math.abs(hour - avgPreferredHour);
  const score = Math.max(0, 1 - diff / 8);

  if (dayOfWeek === 0 || dayOfWeek === 6) return score * 0.3;
  if (dayOfWeek === 5) return score * 0.8;
  return score;
}

export function generateRecommendations(
  date: Date,
  duration: number,
  attendees: User[],
  allEvents: CalendarEvent[],
  profiles: Map<string, UserProfile>
): Recommendation[] {
  const recommendations: Recommendation[] = [];
  const startHour = 9;
  const endHour = 18;
  const slotMinutes = 30;
  const slotsCount = ((endHour - startHour) * 60) / slotMinutes;

  for (let i = 0; i < slotsCount; i++) {
    const slotStart = new Date(date);
    slotStart.setHours(startHour + Math.floor((i * slotMinutes) / 60), (i * slotMinutes) % 60, 0, 0);

    const slotEnd = addMinutes(slotStart, duration);

    if (getHour(slotEnd) > endHour) break;

    const attendeeDetails: AttendeeAvailability[] = attendees.map((user) => {
      const { status, reason, moveableEvents } = getAttendeeStatus(
        user.id,
        slotStart,
        slotEnd,
        allEvents,
        profiles
      );
      return { userId: user.id, status, reason, moveableEvents };
    });

    const availableCount = attendeeDetails.filter((a) => a.status === "available").length;
    const adjustableCount = attendeeDetails.filter((a) => a.status === "adjustable").length;
    const difficultCount = attendeeDetails.filter((a) => a.status === "difficult").length;

    const timeScore = calculateTimeScore(slotStart, profiles);
    const attendeeScore = (availableCount * 1.0 + adjustableCount * 0.6) / attendees.length;
    const burdenPenalty = difficultCount / attendees.length * 0.5;

    const score = (timeScore * 0.3 + attendeeScore * 0.5) * (1 - burdenPenalty);
    const maxScore = 1.0;

    const details = attendeeDetails.filter((a) => a.status !== "available");
    let reason = `${availableCount}명이 바로 참석 가능`;
    if (adjustableCount > 0) {
      reason += `, ${adjustableCount}명은 일정 이동만 하면 됩니다`;
    }
    if (difficultCount > 0) {
      reason += `, ${difficultCount}명은 참석이 어렵습니다`;
    }

    recommendations.push({
      id: generateId(),
      startTime: slotStart,
      endTime: slotEnd,
      score,
      maxScore,
      totalAttendees: attendees.length,
      availableCount,
      adjustableCount,
      difficultCount,
      reason,
      attendeeDetails,
    });
  }

  return recommendations
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
}
