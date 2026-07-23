import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const missing = Object.entries({
  VITE_FIREBASE_API_KEY: firebaseConfig.apiKey,
  VITE_FIREBASE_AUTH_DOMAIN: firebaseConfig.authDomain,
  VITE_FIREBASE_PROJECT_ID: firebaseConfig.projectId,
  VITE_FIREBASE_APP_ID: firebaseConfig.appId,
}).filter(([, value]) => !value);

if (missing.length > 0) {
  console.error(
    "Firebase env missing:",
    missing.map(([key]) => key).join(", "),
    "— set VITE_FIREBASE_* on the host and redeploy.",
  );
}

export const isFirebaseConfigured = missing.length === 0;

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

let analytics: Analytics | null = null;

if (typeof window !== "undefined" && isFirebaseConfigured) {
  void isSupported().then((ok) => {
    if (ok) analytics = getAnalytics(app);
  });
}

export { analytics };
