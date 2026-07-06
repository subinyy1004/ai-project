export type AttendeeStatus = "available" | "adjustable" | "difficult";
export type MoveableStatus = "moveable" | "fixed";

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: string;
  email: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  userId: string;
  moveable: MoveableStatus;
  meetingId?: string;
}

export interface AttendeeAvailability {
  userId: string;
  status: AttendeeStatus;
  reason?: string;
  moveableEvents: CalendarEvent[];
}

export interface Recommendation {
  id: string;
  startTime: Date;
  endTime: Date;
  score: number;
  maxScore: number;
  totalAttendees: number;
  availableCount: number;
  adjustableCount: number;
  difficultCount: number;
  reason: string;
  attendeeDetails: AttendeeAvailability[];
}

export interface Meeting {
  id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  organizerId: string;
  attendees: User[];
  recommendations: Recommendation[];
  selectedRecommendationId?: string;
  status: "pending" | "confirmed" | "cancelled";
  confirmationStatus: Record<string, "pending" | "confirmed" | "adjustment_requested">;
  createdAt: Date;
}

export interface CreateMeetingInput {
  title: string;
  attendeeIds: string[];
  duration: number;
}

export interface WorkingHours {
  start: string;
  end: string;
}

export interface FocusBlock {
  id: string;
  start: Date;
  end: Date;
  label: string;
}

export interface UserProfile {
  userId: string;
  workingHours: WorkingHours;
  preferredMeetingTimes: string[];
  notifications: boolean;
  focusBlocks: FocusBlock[];
}

export interface CalendarDay {
  date: Date;
  events: CalendarEvent[];
  isCurrentMonth: boolean;
  isToday: boolean;
}
