import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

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

/** Contact form → Firestore `contactSubmissions` */
export async function submitContactForm(data: ContactPayload): Promise<SubmitResult> {
  if (!data.firstName?.trim() || !data.email?.trim() || !data.message?.trim() || !data.phone?.trim()) {
    return { ok: false, message: "Please fill in all required fields." };
  }
  if (!emailRegex.test(data.email)) {
    return { ok: false, message: "Invalid email format." };
  }

  try {
    await addDoc(collection(db, "contactSubmissions"), {
      firstName: data.firstName.trim(),
      lastName: data.lastName?.trim() ?? "",
      email: data.email.trim().toLowerCase(),
      phoneNumber: data.phone.trim(),
      companyName: data.company?.trim() ?? "",
      country: data.country?.trim() ?? "",
      message: data.message.trim(),
      createdAt: serverTimestamp(),
    });
    return { ok: true, message: "Form submitted successfully." };
  } catch (error: unknown) {
    console.error("Contact form submit failed:", error);
    return { ok: false, message: firebaseErrorMessage(error, "Something went wrong. Please try again.") };
  }
}

/** Newsletter → Firestore `newsletterEmails` */
export async function submitNewsletterEmail(email: string): Promise<SubmitResult> {
  const trimmed = email?.trim() ?? "";
  if (!trimmed) return { ok: false, message: "Email is required." };
  if (!emailRegex.test(trimmed)) return { ok: false, message: "Invalid email format." };

  try {
    await addDoc(collection(db, "newsletterEmails"), {
      email: trimmed.toLowerCase(),
      createdAt: serverTimestamp(),
    });
    return { ok: true, message: "Subscribed successfully." };
  } catch (error: unknown) {
    console.error("Newsletter submit failed:", error);
    return { ok: false, message: firebaseErrorMessage(error, "Something went wrong. Please try again.") };
  }
}
