import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { hashPassword } from "@/lib/auth/password";
import { prisma } from "@/lib/db/prisma";
import { basicRateLimit } from "@/lib/security/rateLimit";

const schema = z.object({
  role: z.enum(["learner", "teacher"]),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().regex(/^\+27\d{9}$/),
  password: z.string().min(8),
  ageBracket: z.string().optional(),
  parentConsentNotice: z.boolean().default(false)
});

export async function POST(req: NextRequest) {
  const key = req.headers.get("x-forwarded-for") ?? "signup-default";
  if (basicRateLimit(`signup:${key}`, 10, 60_000)) return NextResponse.json({ error: "Rate limit" }, { status: 429 });

  const payload = schema.parse(await req.json());
  const hashedPassword = await hashPassword(payload.password);

  const user = await prisma.user.create({
    data: {
      role: payload.role,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      hashedPassword,
      ageBracket: payload.ageBracket,
      parentConsentNotice: payload.parentConsentNotice
    }
  });

  return NextResponse.json({ id: user.id, role: user.role });
}
