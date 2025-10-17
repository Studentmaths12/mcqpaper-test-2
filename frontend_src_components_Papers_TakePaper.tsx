import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../firebase/firestore";
import { doc, getDoc } from "firebase/firestore";
import { useAuth } from "../../firebase/auth";
import { createSession, saveScore } from "../../firebase/firestore";
import calculateScore from "../../utils/scoreCalculator";
import { jsPDF } from "jspdf";

export default function TakePaper() {
  const { paperId } = useParams();
  const [paper, setPaper] = useState<any>(null);
  const [answers, setAnswers] = useState<any>({});
  const { user } = useAuth();

  useEffect(() => {
    (async () => {
      if (!paperId) return;
      const snap = await getDoc(doc(db, "papers", paperId));
      setPaper({ id: snap.id, ...snap.data() });
    })();
  }, [paperId]);

  if (!paper) return <div>Loading paper...</div>;

  const onChange = (qId: string, value: any) => {
    setAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const submit = async () => {
    if (!user) return;
    const sessionId = await createSession(user.uid, paper.id, Object.entries(answers).map(([k, v]) => ({ qId: k, answer: v })), { duration: 0 });
    // Call scoring: auto => calculate
    const autoScore = calculateScore(paper.questions, answers);
    // Save score to session
    await saveScore(sessionId, { status: "graded", autoScore, gradedAt: new Date() });
    // Update user stats (example - you would use transactions in real app)
    // Generate PDF
    const doc = new jsPDF();
    doc.text(`Paper: ${paper.subject} ${paper.year}`, 10, 10);
    doc.text(`Score: ${autoScore.total}/${autoScore.max}`, 10, 20);
    doc.save(`result-${paper.subject}-${paper.year}.pdf`);
    alert(`Scored ${autoScore.total}/${autoScore.max}`);
  };

  return (
    <div>
      <h2>{paper.subject} — {paper.year}</h2>
      <div>
        {paper.questions.map((q: any) => (
          <div key={q.id}>
            <p>{q.id}. {q.text}</p>
            {q.type === "mcq" ? (
              q.options.map((o: string) => (
                <div key={o}>
                  <label>
                    <input type="radio" name={q.id} onChange={() => onChange(q.id, o)} /> {o}
                  </label>
                </div>
              ))
            ) : (
              <textarea onChange={e => onChange(q.id, e.target.value)} />
            )}
          </div>
        ))}
      </div>
      <button onClick={submit}>Submit</button>
    </div>
  );
}