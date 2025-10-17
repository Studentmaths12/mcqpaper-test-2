# PastPaperPro

PastPaperPro is a student practice app built with React (TypeScript) frontend and Firebase backend (Auth, Firestore, Cloud Functions, Cloud Messaging). It helps users practice past exam papers, auto-score objective questions, support manual/teacher marking for subjective answers, track progress, and analyze performance.

This repo is organized into:
- frontend/ — React app
- functions/ — Firebase Cloud Functions (admin utilities, auto-marking, AI-assisted marking)
- seed/firestoreSeed.json — sample Firestore data
- docs/ — schema and docs
- firebase.json, firestore.rules — Firebase config and security rules

Quick links:
- Firestore schema: docs/firestore-schema.md
- Example env: .env.example

---

## Features
1. Firebase Authentication (email/password + Google)
2. Past Paper browsing, upload & answering mode (timed)
3. Marking schemes and score tracking (auto & manual marking)
4. Progress tracking and analytics (charts)
5. Admin panel with role-based security
6. Dark/light mode, PDF export, push notifications (optional)
7. Optional AI-assisted marking (Cloud Function) and FCM reminders

---

## Local development

Prerequisites:
- Node.js 18+
- Firebase CLI: `npm i -g firebase-tools`
- A Firebase project with Firestore, Authentication, Cloud Functions, and Cloud Messaging enabled

1. Clone the repo:
   git clone https://github.com/your-org/PastPaperPro.git
   cd PastPaperPro

2. Create and configure a Firebase project in the Firebase Console. Enable Email/Password and Google sign-in providers.

3. Copy .env.example -> .env.local in both frontend and functions folders and fill values:
   - REACT_APP_FIREBASE_API_KEY, AUTH_DOMAIN, PROJECT_ID, STORAGE_BUCKET, MESSAGING_SENDER_ID, APP_ID
   - FUNCTIONS_API_KEY (if used)
   - OPENAI_API_KEY (if using AI marking), etc.

4. Install dependencies and run frontend locally:
   cd frontend
   npm install
   npm start

5. Run functions emulator locally:
   cd functions
   npm install
   npm run build
   firebase emulators:start --only functions,firestore,auth

6. Seed sample data (optional):
   Use the Firebase CLI or UI to load seed/firestoreSeed.json into your Firestore.

---

## Deploy

1. Login:
   firebase login

2. Initialize project (if not already):
   firebase init

3. Deploy:
   firebase deploy --only firestore,functions,hosting

The provided GitHub Actions workflow automates deployment on push to `main`.

---

## CI/CD (GitHub Actions)

See .github/workflows/firebase-deploy.yml — on push to `main`, it runs install/build and uses Firebase CLI with service account (set FIREBASE_SERVICE_ACCOUNT env secret) to deploy functions & hosting.

---

## Firestore schema (summary)

See docs/firestore-schema.md for detailed schema. Collections include:
- users (user profiles + stats)
- papers (metadata, questions array, file references)
- markingSchemes (per paper)
- sessions (user attempt, answers, auto/teacher marks)
- goals (user goals)
- admin (metadata)

---

## Security

- Uses Firebase Authentication plus custom claims for admin roles.
- Firestore rules enforce role-based access. See firestore.rules.

---

## Notes & Extensibility

- AI-assisted marking: functions/aiMarker.ts shows an example using an LLM API; set OPENAI_API_KEY.
- Push notifications: configure Firebase Cloud Messaging and use functions/send reminder to schedule.
- PDF export: frontend uses jsPDF to export session results.

---

## Support

If you want a walkthrough, deployment help, or to add features (teacher dashboard, class management), open an issue or PR.
