import React, { useEffect, useState } from "react";
import { useAuth } from "../../firebase/auth";
import { db } from "../../firebase/firestore";
import { query, collection, where, getDocs } from "firebase/firestore";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function ProgressDashboard() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      if (!user) return;
      const q = query(collection(db, "sessions"), where("userId", "==", user.uid));
      const snap = await getDocs(q);
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setSessions(data);
    })();
  }, [user]);

  const chartData = {
    labels: sessions.map(s => new Date((s.gradedAt?.seconds || s.createdAt?.seconds || 0) * 1000).toLocaleDateString()),
    datasets: [
      {
        label: "Score %",
        data: sessions.map(s => s.autoScore ? Math.round((s.autoScore.total / s.autoScore.max) * 100) : 0),
        borderColor: "rgba(75,192,192,1)",
        tension: 0.3
      }
    ]
  };

  return (
    <div>
      <h2>Your Progress</h2>
      <div style={{ width: 600 }}>
        <Line data={chartData} />
      </div>
      <div>
        <h3>Recent Sessions</h3>
        <ul>
          {sessions.map(s => (
            <li key={s.id}>{s.paperId} — {s.autoScore ? `${s.autoScore.total}/${s.autoScore.max}` : "Pending"}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}