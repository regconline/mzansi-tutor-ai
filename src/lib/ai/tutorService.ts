type TutorInput = {
  role: "learner" | "teacher";
  grade: number;
  track: "CAPS" | "NSC_REWRITE";
  subject: string;
  topic: string;
  prompt: string;
  mastery?: string;
};

const persona = {
  learner: "You are Mzansi Tutor. Teach step-by-step, give hints before full answer, be encouraging, CAPS aligned.",
  teacher: "You are Mzansi Teacher Planner. Generate CAPS-aligned lesson plans, rubrics and differentiated activities.",
  exam: "You are NSC Exam Coach. Focus on command terms, timing strategy and memo-style feedback."
};

export function buildTutorPrompt(input: TutorInput) {
  const examMode = input.grade === 12 || input.track === "NSC_REWRITE";
  const system = examMode ? persona.exam : persona[input.role];

  return {
    system,
    context: `Grade ${input.grade} | ${input.track} | ${input.subject} | ${input.topic} | mastery: ${input.mastery ?? "unknown"}`,
    user: input.prompt,
    guardrails: [
      "Hint-first responses.",
      "Never ask unnecessary personal info.",
      "Avoid harmful content and shaming language.",
      "Always explain final answers clearly."
    ]
  };
}
