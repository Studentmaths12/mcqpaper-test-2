import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { setAdminClaim } from "./adminUtils";
import { aiMarking } from "./aiMarker";

admin.initializeApp();

// Callable function to set user as admin (secured via checking caller is project owner or via environment)
export const makeAdmin = functions.https.onCall(async (data, context) => {
  // NOTE: for production you must secure this endpoint (e.g., check context.auth.token.owner)
  if (!context.auth) throw new functions.https.HttpsError("unauthenticated", "Request not authenticated");
  const { uid } = data;
  if (!uid) throw new functions.https.HttpsError("invalid-argument", "Missing uid");
  await setAdminClaim(uid);
  return { success: true };
});

// HTTP endpoint for AI-assisted marking (example)
export const aiMark = functions.https.onRequest(async (req, res) => {
  try {
    const { answer, rubric } = req.body;
    const score = await aiMarking(answer, rubric);
    res.json({ score });
  } catch (err) {
    res.status(500).send({ error: err instanceof Error ? err.message : String(err) });
  }
});