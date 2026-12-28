# RRS GLOBAL CLASSES — React + Vite + Tailwind CSS + Firebase

Complete responsive education platform featuring:
- Premium Navy Blue (`#0a192f`) and Golden (`#d4af37`) UI
- Student Authentication & Registration (Firebase Auth)
- Owner-only Admin Dashboard (verified strictly via `/admins/{uid}` in Firestore)
- Free & Paid Courses (Video Lectures + PDF Notes)
- Live Quizzes & Free/₹9 Competitions with **1-attempt-per-student** enforcement
- Manual PhonePe QR UTR Payment Submission (`pending` -> Admin `approved`/`rejected`)
- Leaderboard & Printable Digital Certificates

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your Firebase Web App credentials:
   ```bash
   cp .env.example .env
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Configure Owner Admin Securely (No Public Admin Registration)

1. Register your owner account normally via `/register`.
2. Open **Firebase Console → Authentication → Users** and copy your account's **UID**.
3. Open **Firebase Console → Firestore Database** and create a collection named `admins`.
4. Add a document whose **Document ID** is your exact **UID** with a field `{ "role": "owner" }`.
5. Deploy `firestore.rules` in **Firebase Console → Firestore Database → Rules**.

## Build & Deploy

```bash
npm run build
```
Deploy the `dist/` folder to **Firebase Hosting**, **Netlify**, or **Vercel**.
