# CineLog

CineLog is a React + Vite movie tracking app with Firebase Authentication, Firestore watchlists, OMDb movie search, ratings, reviews, watch status, Google sign in, dark mode, and a profile page.

## Run locally

```bash
npm install
npm run dev
```

On Windows PowerShell, use `npm.cmd run dev` if script execution policy blocks `npm`.

## Firebase setup

1. Create a Firebase project at https://console.firebase.google.com/.
2. Add a Web app in Project settings and copy the Firebase config values.
3. Enable Authentication providers:
   - Email/password
   - Google
4. Create a Firestore database.
5. Add these values to `.env`:

```bash
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Suggested Firestore rules for authenticated user-owned watchlists:

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/watchlist/{movieId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## OMDb setup

1. Get an API key from https://www.omdbapi.com/apikey.aspx.
2. Add it to `.env`:

```bash
VITE_OMDB_API_KEY=your_omdb_api_key
```

Restart the Vite dev server after editing `.env`.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```
