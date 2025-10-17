Firestore Schema (summary)

Collections:
- users/{userId}
  - name: string
  - email: string
  - avatar: string
  - stats: { totalSessions: number, avgScore: number, streak: number }
  - role: string (e.g., "admin")
  - createdAt: timestamp

- papers/{paperId}
  - subject: string
  - year: number
  - marks: number
  - difficulty: string
  - questions: array of {
      id: string,
      type: "mcq" | "short" | "long",
      text: string,
      options?: string[],
      correctAnswer?: string, // optional - used for auto marking
      marks: number
    }
  - mediaRefs: optional storage refs

- markingSchemes/{schemeId}
  - paperId: string
  - schemes: map of questionId -> { type: "auto"|"rubric", correctAnswer?, rubric? }

- sessions/{sessionId}
  - userId: string
  - paperId: string
  - answers: array of { qId: string, answer: any }
  - meta: { duration, startedAt }
  - status: "pending" | "graded"
  - autoScore: { total, max, details }
  - teacherMarks: optional corrections
  - createdAt, gradedAt

- goals/{goalId}
  - userId: string
  - goalType: string
  - target: number
  - progress: number
  - createdAt

Indexes: 
- sessions: index on (userId, createdAt) for progress queries
- papers: index on (subject, year)