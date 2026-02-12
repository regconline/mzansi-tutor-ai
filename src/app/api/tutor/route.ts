import { NextRequest, NextResponse } from "next/server";
import { buildTutorPrompt } from "@/lib/ai/tutorService";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const promptPack = buildTutorPrompt(body);
  const message = `Hint: Start by defining each term.\\n\\n${promptPack.context}\\n\\nDomain is all possible x-values, range is resulting y-values. Let's test with f(x)=2x+1.`;
  return NextResponse.json({ message, metadata: promptPack });
}
