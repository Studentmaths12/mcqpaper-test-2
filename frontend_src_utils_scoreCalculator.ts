type Question = {
  id: string;
  type: "mcq" | "short" | "long";
  marks: number;
};

export default function calculateScore(questions: Question[], answers: Record<string, any>) {
  let total = 0;
  let max = 0;
  const details: any[] = [];
  questions.forEach(q => {
    max += q.marks;
    // For MCQ, assume marking scheme in question.answer
    // For demo, question.correctAnswer present
    const given = answers[q.id];
    let mark = 0;
    if (q.type === "mcq") {
      if (given === (q as any).correctAnswer) mark = q.marks;
    } else {
      // subjective: 0 for auto, teacher marks later
      mark = 0;
    }
    total += mark;
    details.push({ qId: q.id, obtained: mark, max: q.marks });
  });
  return { total, max, details };
}