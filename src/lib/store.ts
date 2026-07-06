import { create } from "zustand";
import {
  User,
  CalendarEvent,
  Meeting,
  UserProfile,
  Recommendation,
  CreateMeetingInput,
  AttendeeStatus,
} from "./types";
import {
  mockUsers,
  mockMeetings,
  mockCurrentUser,
  generateMockEvents,
  generateMockProfiles,
} from "./mock-data";
import { generateRecommendations } from "./ai-algorithm";
import { generateId } from "./utils";

interface AppState {
  currentUser: User;
  users: User[];
  events: CalendarEvent[];
  meetings: Meeting[];
  profiles: UserProfile[];
  selectedDate: Date;
  viewMode: "month" | "week";

  createMeetingInput: Partial<CreateMeetingInput>;
  recommendations: Recommendation[];
  selectedRecommendation: Recommendation | null;
  isCreating: boolean;
  creationStep: "form" | "attendees" | "recommendation" | "detail" | "confirmation";

  isLoading: boolean;
  loadingProgress: number;
  loadingText: string;
  error: string | null;
  toast: { message: string; type: "success" | "error" } | null;

  setSelectedDate: (date: Date) => void;
  setViewMode: (mode: "month" | "week") => void;
  setCreateMeetingInput: (input: Partial<CreateMeetingInput>) => void;
  resetCreation: () => void;
  nextStep: () => void;
  prevStep: () => void;
  setCreationStep: (step: AppState["creationStep"]) => void;

  generateRecommendations: () => Promise<void>;
  selectRecommendation: (rec: Recommendation | null) => void;

  setAttendeeStatus: (userId: string, status: AttendeeStatus) => void;
  toggleMoveable: (eventId: string) => void;
  toggleAttendee: (userId: string) => void;

  confirmAttendance: (meetingId: string, userId: string, status: "confirmed" | "adjustment_requested", note?: string) => void;
  createMeeting: () => void;

  updateProfile: (userId: string, profile: Partial<UserProfile>) => void;
  showToast: (message: string, type: "success" | "error") => void;
  clearToast: () => void;
  setError: (error: string | null) => void;
}

const initialEvents = generateMockEvents();
const initialProfiles = generateMockProfiles();

export const useAppStore = create<AppState>((set, get) => ({
  currentUser: mockCurrentUser,
  users: mockUsers,
  events: initialEvents,
  meetings: mockMeetings,
  profiles: initialProfiles,
  selectedDate: new Date(),
  viewMode: "month",

  createMeetingInput: {},
  recommendations: [],
  selectedRecommendation: null,
  isCreating: false,
  creationStep: "form",

  isLoading: false,
  loadingProgress: 0,
  loadingText: "",
  error: null,
  toast: null,

  setSelectedDate: (date) => set({ selectedDate: date }),
  setViewMode: (mode) => set({ viewMode: mode }),

  setCreateMeetingInput: (input) =>
    set((state) => ({
      createMeetingInput: { ...state.createMeetingInput, ...input },
    })),

  resetCreation: () =>
    set({
      createMeetingInput: {},
      recommendations: [],
      selectedRecommendation: null,
      creationStep: "form",
      isCreating: false,
      isLoading: false,
      loadingProgress: 0,
      loadingText: "",
      error: null,
    }),

  nextStep: () => {
    const { creationStep, createMeetingInput } = get();
    if (creationStep === "form" && createMeetingInput.title && createMeetingInput.duration) {
      set({ creationStep: "attendees" });
    } else if (creationStep === "attendees" && (createMeetingInput.attendeeIds?.length ?? 0) > 0) {
      const state = get();
      state.generateRecommendations();
      set({ creationStep: "recommendation" });
    } else if (creationStep === "recommendation" && get().selectedRecommendation) {
      set({ creationStep: "detail" });
    } else if (creationStep === "detail") {
      set({ creationStep: "confirmation" });
    }
  },

  prevStep: () => {
    const { creationStep } = get();
    if (creationStep === "attendees") set({ creationStep: "form" });
    else if (creationStep === "recommendation") set({ creationStep: "attendees" });
    else if (creationStep === "detail") set({ creationStep: "recommendation" });
    else if (creationStep === "confirmation") set({ creationStep: "detail" });
  },

  setCreationStep: (step) => set({ creationStep: step }),

  generateRecommendations: async () => {
    set({ isLoading: true, loadingProgress: 0, loadingText: "참석자 일정 확인 중", error: null });

    await new Promise((r) => setTimeout(r, 600));
    set({ loadingProgress: 33, loadingText: "업무 분석 중" });

    await new Promise((r) => setTimeout(r, 600));
    set({ loadingProgress: 66, loadingText: "추천 생성 중" });

    await new Promise((r) => setTimeout(r, 600));

    const { createMeetingInput, users, events, profiles, selectedDate } = get();
    const attendees = users.filter((u) =>
      createMeetingInput.attendeeIds?.includes(u.id)
    );
    const profilesMap = new Map(profiles.map((p) => [p.userId, p]));

    const recommendations = generateRecommendations(
      selectedDate,
      createMeetingInput.duration || 30,
      attendees,
      events,
      profilesMap
    );

    set({
      recommendations,
      isLoading: false,
      loadingProgress: 100,
    });
  },

  selectRecommendation: (rec) => set({ selectedRecommendation: rec }),

  setAttendeeStatus: (userId, status) => {
    set((state) => ({
      events: state.events.map((e) =>
        e.userId === userId && e.meetingId ? { ...e, moveable: status === "adjustable" ? "moveable" : "fixed" } : e
      ),
    }));
  },

  toggleMoveable: (eventId) => {
    set((state) => ({
      events: state.events.map((e) =>
        e.id === eventId
          ? { ...e, moveable: e.moveable === "moveable" ? "fixed" : "moveable" }
          : e
      ),
    }));
  },

  toggleAttendee: (userId) => {
    set((state) => {
      const current = state.createMeetingInput.attendeeIds || [];
      const updated = current.includes(userId)
        ? current.filter((id) => id !== userId)
        : [...current, userId];
      return {
        createMeetingInput: { ...state.createMeetingInput, attendeeIds: updated },
      };
    });
  },

  confirmAttendance: (meetingId, userId, status) => {
    set((state) => ({
      meetings: state.meetings.map((m) =>
        m.id === meetingId
          ? {
              ...m,
              confirmationStatus: {
                ...m.confirmationStatus,
                [userId]: status,
              },
            }
          : m
      ),
    }));
  },

  updateProfile: (userId, profile) =>
    set((state) => ({
      profiles: state.profiles.map((p) =>
        p.userId === userId ? { ...p, ...profile } : p
      ),
    })),

  createMeeting: () => {
    const { createMeetingInput, selectedRecommendation, currentUser, users } = get();
    if (!selectedRecommendation || !createMeetingInput.title) return;

    const attendees = users.filter((u) =>
      createMeetingInput.attendeeIds?.includes(u.id)
    );

    const newMeeting: Meeting = {
      id: generateId(),
      title: createMeetingInput.title,
      startTime: selectedRecommendation.startTime,
      endTime: selectedRecommendation.endTime,
      duration: createMeetingInput.duration || 30,
      organizerId: currentUser.id,
      attendees,
      recommendations: get().recommendations,
      selectedRecommendationId: selectedRecommendation.id,
      status: "pending",
      confirmationStatus: {},
      createdAt: new Date(),
    };

    attendees.forEach((a) => {
      newMeeting.confirmationStatus[a.id] = "pending";
    });

    const meetingEvent: CalendarEvent = {
      id: `event-${newMeeting.id}`,
      title: newMeeting.title,
      start: newMeeting.startTime,
      end: newMeeting.endTime,
      userId: currentUser.id,
      moveable: "fixed",
      meetingId: newMeeting.id,
    };

    set((state) => ({
      meetings: [...state.meetings, newMeeting],
      events: [...state.events, meetingEvent],
      isCreating: true,
    }));

    set({
      isCreating: false,
      creationStep: "form",
      createMeetingInput: {},
      recommendations: [],
      selectedRecommendation: null,
    });
  },

  showToast: (message, type) => set({ toast: { message, type } }),
  clearToast: () => set({ toast: null }),
  setError: (error) => set({ error }),
}));
