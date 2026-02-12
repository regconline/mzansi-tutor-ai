import Link from "next/link";
import { ReactNode } from "react";

export function NavShell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="card" style={{ position: "sticky", top: 8, zIndex: 5 }}>
        <strong>Mzansi AI Tutor</strong>
        <nav style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
          <Link href="/learner/dashboard">Learner</Link>
          <Link href="/teacher/dashboard">Teacher</Link>
          <Link href="/learner/exam-mode">Exam Mode</Link>
          <Link href="/learner/tutor">AI Tutor</Link>
        </nav>
      </header>
      <main>{children}</main>
    </>
  );
}
