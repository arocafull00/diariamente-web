import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { origin } = new URL(request.url);
  const { userId } = await auth();

  return NextResponse.redirect(`${origin}${userId ? "/" : "/onboarding"}`);
}
