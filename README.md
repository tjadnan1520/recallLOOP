# RecallLoop (prototype)

Test. Miss. Revise. Master. Supports SDG 4 (Quality Education).

## Run
    npm install
    npm run dev

## Deploy to Vercel
1. In Vercel, choose **Add New > Project** and import this repository.
2. Keep the detected settings (`vercel.json` sets them) and click **Deploy**.

No environment variables are needed. Each push to `main` redeploys.

## Areas
- `/` public site
- `/student` exams, flashcards, assignments, 1:1 booking, chat
- `/teacher` scores, assignments and grading, time slots, chat

## Simulated in this prototype
- Questions are fixed samples, **not** generated from the uploaded PDF.
- Written answers are graded by keyword matching.
- Email alerts are listed in the app; nothing is sent.
- Video call is a mock screen.
- No login. One demo student and teacher share data in the browser's localStorage.

## Connecting the AI API
Replace the implementation in `src/services/examService.ts`.
- The PDF itself is not stored yet; upload and the `Material` type must be extended.
- `ExamSetup` limits question counts using `BANK_SIZE` from the mock; replace that too.
- Never put a secret API key in frontend code. Use a small server or serverless proxy.

The app name is in `src/brand.ts` (also `index.html`).
