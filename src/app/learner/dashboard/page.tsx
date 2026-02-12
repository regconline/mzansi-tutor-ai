import { AnimatedCard } from "@/components/AnimatedCard";
import { ProgressRing } from "@/components/ProgressRing";
import Link from "next/link";

export default function LearnerDashboard() {
  return (
    <>
      <AnimatedCard>
        <h2>Welcome back, learner 👋</h2>
        <p>Track: CAPS | Grade 11 | Streak: 🔥 5 days | Points: 1840</p>
        <ProgressRing score={68} />
      </AnimatedCard>
      <section className="grid">
        <AnimatedCard><h3>Continue Learning</h3><p>Mathematics: Functions and graphs</p></AnimatedCard>
        <AnimatedCard><h3>Daily Plan</h3><ul><li>Weakness drill: Trig</li><li>English summary practice</li></ul></AnimatedCard>
        <AnimatedCard><h3>Quick Actions</h3><p><Link href="/learner/tutor">Ask Tutor</Link> · <Link href="/learner/quiz">Practice Quiz</Link></p></AnimatedCard>
      </section>
    </>
  );
}
