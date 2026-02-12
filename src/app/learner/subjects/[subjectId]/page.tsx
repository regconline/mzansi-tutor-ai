import { AnimatedCard } from "@/components/AnimatedCard";

export default function SubjectDetail({ params }: { params: { subjectId: string } }) {
  return (
    <AnimatedCard>
      <h2>Subject: {params.subjectId}</h2>
      <p>Topic Map: Term -> Topic -> Lessons -> Activities</p>
      <ul>
        <li>Term 1: Foundations</li>
        <li>Term 2: Application</li>
        <li>Term 3: Assessment prep</li>
        <li>Term 4: Exam revision</li>
      </ul>
    </AnimatedCard>
  );
}
