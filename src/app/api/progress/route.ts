import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { calculateMastery } from "@/lib/progress/mastery";

const schema = z.object({ learnerUserId: z.string(), subjectId: z.string(), grade: z.number(), topic: z.string(), score: z.number(), timeSpentSec: z.number() });

export async function POST(req: NextRequest) {
  const payload = schema.parse(await req.json());
  const mastery = calculateMastery(payload.score);

  const progress = await prisma.progress.upsert({
    where: { id: `${payload.learnerUserId}-${payload.subjectId}-${payload.topic}` },
    create: {
      id: `${payload.learnerUserId}-${payload.subjectId}-${payload.topic}`,
      learnerUserId: payload.learnerUserId,
      subjectId: payload.subjectId,
      grade: payload.grade,
      topic: payload.topic,
      masteryLevel: mastery,
      timeSpentSec: payload.timeSpentSec
    },
    update: {
      masteryLevel: mastery,
      timeSpentSec: { increment: payload.timeSpentSec }
    }
  });

  return NextResponse.json(progress);
}
