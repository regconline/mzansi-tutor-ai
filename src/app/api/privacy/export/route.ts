import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function POST(req: NextRequest) {
  const { userId } = await req.json();
  const [user, profile, progress, quizzes] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId } }),
    prisma.learnerProfile.findUnique({ where: { userId } }),
    prisma.progress.findMany({ where: { learnerUserId: userId } }),
    prisma.quiz.findMany({ where: { learnerUserId: userId } })
  ]);

  return NextResponse.json({ user, profile, progress, quizzes });
}
