import React, { useEffect, useState } from "react";
import { getPapers } from "../../firebase/firestore";
import { Link } from "react-router-dom";

export default function BrowsePapers() {
  const [papers, setPapers] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      const p = await getPapers();
      setPapers(p as any[]);
    })();
  }, []);
  return (
    <div>
      <h2>Past Papers</h2>
      <ul>
        {papers.map(p => (
          <li key={p.id}>
            <h3>{p.subject} — {p.year} ({p.marks} marks)</h3>
            <p>Difficulty: {p.difficulty}</p>
            <Link to={`/take/${p.id}`}>Take Paper</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}