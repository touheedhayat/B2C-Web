# B2C Website

Frontend (Vite + React) with **Firebase** (Firestore) for contact form and newsletter.

## Structure

```
b2c-zenith/
├── apps/
│   └── frontend/   ← Vite + React (B2C website + Firebase SDK)
├── firebase.json
├── firestore.rules
└── package.json
```

## Setup

1. **Install**
   ```bash
   npm install
   ```

2. **Firebase env** – Copy `apps/frontend/.env.example` to `apps/frontend/.env` and fill in your Firebase web config values (`VITE_FIREBASE_*`).

3. **Enable Firestore** in the [Firebase Console](https://console.firebase.google.com/) for project `b2c-web-b4863` (Create database → production or test mode).

4. **Deploy security rules** (one-time, after `firebase login`):
   ```bash
   npx firebase deploy --only firestore:rules --project b2c-web-b4863
   ```

## Run

```bash
npm run dev
```

- Frontend: http://localhost:8080

## Data

| Collection             | Source              |
|------------------------|---------------------|
| `contactSubmissions`   | Contact page form   |
| `newsletterEmails`     | Footer / Blog signup|

## Build

```bash
npm run build
```

Output: `apps/frontend/dist`
