import { NextRequest, NextResponse } from "next/server";
import { generateMockProfiles } from "@/lib/mock-data";

let profiles = generateMockProfiles();

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;
  const profile = profiles.find((p) => p.userId === userId);
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }
  return NextResponse.json(profile);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;
  const body = await request.json();
  profiles = profiles.map((p) =>
    p.userId === userId ? { ...p, ...body } : p
  );
  const updated = profiles.find((p) => p.userId === userId);
  return NextResponse.json(updated);
}
