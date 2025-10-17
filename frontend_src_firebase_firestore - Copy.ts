import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, getDoc, setDoc, addDoc, query, where, getDocs, updateDoc, serverTimestamp } from "firebase/firestore";
import { firebaseConfig } from "./config";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Example helper functions
export const getPapers = async () => {
  const q = query(collection(db, "papers"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const createSession = async (userId: string, paperId: string, answers: any[], meta: any) => {
  const sessionRef = await addDoc(collection(db, "sessions"), {
    userId,
    paperId,
    answers,
    createdAt: serverTimestamp(),
    status: "pending",
    meta
  });
  return sessionRef.id;
};

export const saveScore = async (sessionId: string, scoreData: any) => {
  await setDoc(doc(db, "sessions", sessionId), {
    ...scoreData
  }, { merge: true });
};