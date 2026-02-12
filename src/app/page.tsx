import Link from "next/link";
import { AnimatedCard } from "@/components/AnimatedCard";

export default function Home() {
  return (
    <>
      <AnimatedCard>
        <h1>Mzansi AI Tutor</h1>
        <p>CAPS + NSC aligned Grade 7-12 learner and teacher companion.</p>
        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/learner/dashboard" className="btn">Learner Dashboard</Link>
          <Link href="/teacher/dashboard" className="btn">Teacher Tools</Link>
        </div>
      </AnimatedCard>
    </>
  );
}
