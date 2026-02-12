import { AnimatedCard } from "@/components/AnimatedCard";
import Link from "next/link";

export default function TeacherDashboard() {
  return (
    <AnimatedCard>
      <h2>Teacher Dashboard</h2>
      <p>Lesson planner, assessment builder and class analytics.</p>
      <p><Link href="/teacher/planner">Planner</Link> · <Link href="/teacher/classes">Classes</Link></p>
    </AnimatedCard>
  );
}
