import { NextResponse } from "next/server";
import { generateMockEvents } from "@/lib/mock-data";

export async function GET() {
  const events = generateMockEvents();
  return NextResponse.json(events);
}
