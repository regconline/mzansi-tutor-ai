"use client";
import { useState } from "react";
import { AnimatedCard } from "@/components/AnimatedCard";

export default function QuizPage() {
  const [feedback, setFeedback] = useState("");
  return (
    <AnimatedCard>
      <h2>Practice Quiz</h2>
      <p>Question: Solve 2x + 6 = 14</p>
      <button className="btn" onClick={() => setFeedback("✅ Correct! x = 4. Hint: isolate x.")}>Submit x = 4</button>
      <p>{feedback}</p>
    </AnimatedCard>
  );
}
