import React, { useEffect, useState } from "react";
import { useAuth } from "../../firebase/auth";
import { db } from "../../firebase/firestore";
import { collection, getDocs } from "firebase/firestore";

export default function AdminPanel() {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [papers, setPapers] = useState<any[]>([]);

  useEffect(() => {
    // Check custom claims on user token
    (async () => {
      if (!user) return;
      const token = await (user.getIdTokenResult ? user.getIdTokenResult(true) : user.getIdToken(true));
      setIsAdmin(token?.claims?.admin === true);
      if (token?.claims?.admin) {
        const snap = await getDocs(collection(db, "papers"));
        setPapers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }
    })();
  }, [user]);

  if (!isAdmin) return <div>Admin access required.</div>;

  return (
    <div>
      <h2>Admin Panel</h2>
      <h3>Papers</h3>
      <ul>
        {papers.map(p => <li key={p.id}>{p.subject} {p.year}</li>)}
      </ul>
      <p>Functions: upload papers, edit marking schemes, review sessions (not fully implemented in demo)</p>
    </div>
  );
}