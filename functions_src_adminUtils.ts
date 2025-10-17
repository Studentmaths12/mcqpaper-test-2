import * as admin from "firebase-admin";

export async function setAdminClaim(uid: string) {
  await admin.auth().setCustomUserClaims(uid, { admin: true });
  // Optionally write to Firestore for quick checking
  const db = admin.firestore();
  await db.collection("users").doc(uid).set({ role: "admin" }, { merge: true });
}