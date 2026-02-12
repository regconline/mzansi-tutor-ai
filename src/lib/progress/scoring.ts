export type QuizQuestion = { id: string; answer: string; marks: number };

export function scoreQuiz(questions: QuizQuestion[], answers: Record<string, string>) {
  const total = questions.reduce((acc, q) => acc + q.marks, 0);
  const earned = questions.reduce((acc, q) => (answers[q.id]?.trim().toLowerCase() === q.answer.trim().toLowerCase() ? acc + q.marks : acc), 0);
  return Math.round((earned / Math.max(1, total)) * 100);
}
