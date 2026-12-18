/**
 * Contact form validation, shared by the browser form (components/sections/contact-form.tsx) and the
 * Pages Function that sends the email (functions/api/contact.ts). Keep it free of imports: the function
 * bundles it, and `node --test` runs it directly.
 */

export const CONTACT_LIMITS = { name: 100, email: 254, company: 100, message: 5000 } as const;

export type ContactField = "name" | "email" | "company" | "purpose" | "message";
export type ContactInput = Record<ContactField, string>;

export interface ContactPurpose {
  /** Sent to the server and checked there. */
  value: string;
  /** The option in the form's "What's this about?" dropdown, and the email's About line. */
  label: string;
  /** Starts the email subject: "<subject> from <name>". */
  subject: string;
  /** Shown under Message once this option is picked, so the first message carries what a reply needs. */
  hint?: string;
}

/** The reasons a visitor can pick. The form lists them in this order; the server accepts only these values. */
export const CONTACT_PURPOSES: readonly ContactPurpose[] = [
  {
    value: "job",
    label: "A job opportunity",
    subject: "Job opportunity",
    hint: "The role and the team, plus a link to the listing if there is one.",
  },
  {
    value: "project",
    label: "A freelance or commissioned project",
    subject: "Project inquiry",
    hint: "What you need and by when, plus a budget range if you have one.",
  },
  { value: "other", label: "Something else", subject: "Portfolio message" },
];

/** The option for a purpose value, or undefined when it isn't one of them. */
export function contactPurpose(value: string): ContactPurpose | undefined {
  return CONTACT_PURPOSES.find((p) => p.value === value);
}

/** The error for an empty field; a field missing here (company) is optional. */
const EMPTY: Partial<Record<ContactField, string>> = {
  name: "Enter your name.",
  email: "Enter your email address.",
  message: "Write a message.",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The error for one field's value (trimmed first), or undefined when it's fine. */
export function validateField(field: ContactField, value: string): string | undefined {
  const v = value.trim();
  if (field === "purpose") return contactPurpose(v) ? undefined : "Choose what this is about.";
  if (!v) return EMPTY[field];
  const limit = CONTACT_LIMITS[field];
  if (v.length > limit) return `Keep this under ${limit.toLocaleString("en-US")} characters.`;
  if (field === "email" && !EMAIL_PATTERN.test(v)) return "Enter an email address like name@example.com.";
  return undefined;
}

/** Trims every field (anything that isn't a string counts as empty) and collects the errors. */
export function validateContact(raw: Partial<Record<ContactField, unknown>>): {
  values: ContactInput;
  errors: Partial<Record<ContactField, string>>;
} {
  const values = {} as ContactInput;
  const errors: Partial<Record<ContactField, string>> = {};
  for (const field of ["name", "email", "company", "purpose", "message"] as const) {
    const value = raw[field];
    values[field] = typeof value === "string" ? value.trim() : "";
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return { values, errors };
}
