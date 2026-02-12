"use client";
import { useState } from "react";
import { AnimatedCard } from "@/components/AnimatedCard";

export default function TutorPage() {
  const [reply, setReply] = useState("Typing indicator...");

  async function askTutor() {
    const r = await fetch("/api/tutor", { method: "POST", body: JSON.stringify({ role: "learner", grade: 11, track: "CAPS", subject: "Mathematics", topic: "Functions", prompt: "Explain domain and range" }) });
    const data = await r.json();
    setReply(data.message);
  }

  return (
    <AnimatedCard>
      <h2>AI Tutor Chat</h2>
      <button className="btn" onClick={askTutor}>Ask: Domain vs Range</button>
      <p>{reply}</p>
      <button style={{ marginTop: 10 }}>Report issue</button>
    </AnimatedCard>
  );
}
