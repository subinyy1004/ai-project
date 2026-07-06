import { NextRequest, NextResponse } from "next/server";
import { mockMeetings } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import { Meeting } from "@/lib/types";

let meetings = [...mockMeetings];

export async function GET() {
  return NextResponse.json(meetings);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const newMeeting: Meeting = {
    id: generateId(),
    title: body.title,
    startTime: new Date(body.startTime),
    endTime: new Date(body.endTime),
    duration: body.duration,
    organizerId: body.organizerId,
    attendees: body.attendees || [],
    recommendations: body.recommendations || [],
    selectedRecommendationId: body.selectedRecommendationId,
    status: "pending",
    confirmationStatus: body.confirmationStatus || {},
    createdAt: new Date(),
  };
  meetings = [...meetings, newMeeting];
  return NextResponse.json(newMeeting, { status: 201 });
}
