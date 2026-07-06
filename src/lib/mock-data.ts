import { User, CalendarEvent, Meeting, UserProfile, FocusBlock } from "./types";

export const mockUsers: User[] = [
  { id: "user-1", name: "김수빈", avatar: "", role: "PM", email: "subin@example.com" },
  { id: "user-2", name: "김디자이너", avatar: "", role: "디자이너", email: "designer@example.com" },
  { id: "user-3", name: "박엔지니어", avatar: "", role: "프론트엔드", email: "engineer@example.com" },
  { id: "user-4", name: "최PM", avatar: "", role: "PM", email: "choi@example.com" },
  { id: "user-5", name: "이백엔드", avatar: "", role: "백엔드", email: "back@example.com" },
  { id: "user-6", name: "정마케터", avatar: "", role: "마케팅", email: "marketing@example.com" },
  { id: "user-7", name: "강디자이너", avatar: "", role: "디자이너", email: "kang@example.com" },
  { id: "user-8", name: "조기획", avatar: "", role: "기획", email: "jo@example.com" },
  { id: "user-9", name: "한데이터", avatar: "", role: "데이터", email: "han@example.com" },
];

function createDate(hour: number, minute: number = 0, dayOffset: number = 0): Date {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  d.setDate(d.getDate() + dayOffset);
  if (d.getDay() === 6) d.setDate(d.getDate() + 2);
  if (d.getDay() === 0) d.setDate(d.getDate() + 1);
  return d;
}

export function generateMockEvents(): CalendarEvent[] {
  const today = new Date();
  const events: CalendarEvent[] = [];
  const titles = [
    "디자인 리뷰", "스프린트 플래닝", "데일리 스크럼",
    "1:1 면담", "기획 회의", "기술 검토",
    "마케팅 전략 회의", "사용자 테스트", "회고",
    "디자인 시스템 논의", "API 스펙 논의", "릴리즈 점검",
  ];

  mockUsers.slice(1).forEach((user, idx) => {
    const numEvents = 2 + (idx % 3);
    for (let i = 0; i < numEvents; i++) {
      const dayOffset = i * 2 + idx;
      const hour = 9 + ((i * 3 + idx) % 8);
      const duration = 30 + ((i * 15) % 60);
      const start = createDate(hour, 0, dayOffset);
      const end = new Date(start.getTime() + duration * 60000);

      events.push({
        id: `event-${user.id}-${i}`,
        title: titles[(idx + i * 3) % titles.length],
        start,
        end,
        userId: user.id,
        moveable: idx % 3 === 0 ? "moveable" : "fixed",
      });
    }
  });

  return events;
}

export function generateMockProfiles(): UserProfile[] {
  return mockUsers.map((user) => ({
    userId: user.id,
    workingHours: { start: "09:00", end: "18:00" },
    preferredMeetingTimes: ["10:00", "11:00", "14:00", "15:00", "16:00"],
    notifications: true,
    focusBlocks: [
      {
        id: `focus-${user.id}-1`,
        start: createDate(9, 0, 0),
        end: createDate(11, 0, 0),
        label: "집중 업무",
      },
    ],
  }));
}

export const mockMeetings: Meeting[] = [
  {
    id: "meeting-1",
    title: "스프린트 데모",
    startTime: createDate(14, 0, -1),
    endTime: createDate(15, 0, -1),
    duration: 60,
    organizerId: "user-1",
    attendees: [mockUsers[2], mockUsers[3]],
    recommendations: [],
    status: "confirmed",
    confirmationStatus: {
      "user-2": "confirmed",
      "user-3": "confirmed",
    },
    createdAt: new Date(Date.now() - 86400000),
  },
  {
    id: "meeting-2",
    title: "디자인 QA",
    startTime: createDate(11, 0, 1),
    endTime: createDate(11, 30, 1),
    duration: 30,
    organizerId: "user-1",
    attendees: [mockUsers[1], mockUsers[6]],
    recommendations: [],
    status: "pending",
    confirmationStatus: {
      "user-1": "pending",
      "user-6": "pending",
    },
    createdAt: new Date(Date.now() - 3600000),
  },
];

export const mockCurrentUser: User = mockUsers[0];
