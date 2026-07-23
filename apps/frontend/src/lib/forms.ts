import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";

export type ContactPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  country?: string;
  message: string;
};

type SubmitResult = { ok: boolean; message?: string };

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WRITE_TIMEOUT_MS = 15000;

function firebaseErrorMessage(error: unknown, fallback: string): string {
  const code =
    typeof error === "object" && error && "code" in error
      ? String((error as { code: string }).code)
      : "";
  if (code === "permission-denied") {
    return "Firestore permission denied. Check your Firebase security rules.";
  }
  return fallback;
}

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function ensureFirebase(): SubmitResult | null {
  if (!isFirebaseConfigured) {
    return {
      ok: false,
      message: "Firebase is not configured. Redeploy with VITE_FIREBASE_* environment variables.",
    };
  }
  return null;
}

/** Contact form → Firestore `contactSubmissions` */
export async function submitContactForm(data: ContactPayload): Promise<SubmitResult> {
  const configError = ensureFirebase();
  if (configError) return configError;

  if (!data.firstName?.trim() || !data.email?.trim() || !data.message?.trim() || !data.phone?.trim()) {
    return { ok: false, message: "Please fill in all required fields." };
  }
  if (!emailRegex.test(data.email)) {
    return { ok: false, message: "Invalid email format." };
  }

  try {
    await withTimeout(
      addDoc(collection(db, "contactSubmissions"), {
        firstName: data.firstName.trim(),
        lastName: data.lastName?.trim() ?? "",
        email: data.email.trim().toLowerCase(),
        phoneNumber: data.phone.trim(),
        companyName: data.company?.trim() ?? "",
        country: data.country?.trim() ?? "",
        message: data.message.trim(),
        createdAt: serverTimestamp(),
      }),
      WRITE_TIMEOUT_MS,
    );
    return { ok: true, message: "Form submitted successfully." };
  } catch (error: unknown) {
    console.error("Contact form submit failed:", error);
    if (error instanceof Error && error.message === "timeout") {
      return { ok: false, message: "Request timed out. Please try again." };
    }
    return { ok: false, message: firebaseErrorMessage(error, "Something went wrong. Please try again.") };
  }
}

/** Newsletter → Firestore `newsletterEmails` */
export async function submitNewsletterEmail(email: string): Promise<SubmitResult> {
  const configError = ensureFirebase();
  if (configError) return configError;

  const trimmed = email?.trim() ?? "";
  if (!trimmed) return { ok: false, message: "Email is required." };
  if (!emailRegex.test(trimmed)) return { ok: false, message: "Invalid email format." };

  try {
    await withTimeout(
      addDoc(collection(db, "newsletterEmails"), {
        email: trimmed.toLowerCase(),
        createdAt: serverTimestamp(),
      }),
      WRITE_TIMEOUT_MS,
    );
    return { ok: true, message: "Subscribed successfully." };
  } catch (error: unknown) {
    console.error("Newsletter submit failed:", error);
    if (error instanceof Error && error.message === "timeout") {
      return { ok: false, message: "Request timed out. Please try again." };
    }
    return { ok: false, message: firebaseErrorMessage(error, "Something went wrong. Please try again.") };
  }
}
