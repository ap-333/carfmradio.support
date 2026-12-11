export const inquiryCategories = [
  "New subscription question",
  "Package or pricing question",
  "Vehicle compatibility question",
  "Existing subscription question",
  "Renewal or billing question",
  "Something else",
] as const;

export type ContactInput = {
  name: string;
  email: string;
  category: string;
  message: string;
  consent: boolean;
  /** Honeypot: real visitors leave this empty. */
  website?: string;
  /** Epoch ms when the form was rendered (spam timing check). */
  startedAt?: number;
};

export type FieldErrors = Partial<Record<"name" | "email" | "category" | "message" | "consent", string>>;

/** Strip control characters and angle brackets, collapse whitespace. */
export function sanitize(value: unknown, max: number, multiline = false): string {
  if (typeof value !== "string") return "";
  let v = value.normalize("NFKC").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  v = v.replace(/[<>]/g, "");
  v = multiline ? v.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : v.replace(/\s+/g, " ");
  return v.trim().slice(0, max);
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: Partial<ContactInput>): { errors: FieldErrors; clean: ContactInput } {
  const clean: ContactInput = {
    name: sanitize(input.name, 100),
    email: sanitize(input.email, 254).toLowerCase(),
    category: sanitize(input.category, 80),
    message: sanitize(input.message, 2000, true),
    consent: input.consent === true,
    website: sanitize(input.website, 200),
    startedAt: typeof input.startedAt === "number" ? input.startedAt : undefined,
  };
  const errors: FieldErrors = {};
  if (clean.name.length < 2) errors.name = "Enter your name (at least 2 characters).";
  if (!emailRe.test(clean.email)) errors.email = "Enter a valid email address, like name@example.com.";
  if (!(inquiryCategories as readonly string[]).includes(clean.category))
    errors.category = "Choose what your inquiry is about.";
  if (clean.message.length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  if (!clean.consent) errors.consent = "Please confirm you agree to be contacted about your inquiry.";
  return { errors, clean };
}
