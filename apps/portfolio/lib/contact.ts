/**
 * Contact form validation, shared by the browser form (components/sections/contact-form.tsx) and the
 * Pages Function that sends the email (functions/api/contact.ts). Keep it free of imports: the function
 * bundles it, and `node --test` runs it directly.
 */

export const CONTACT_LIMITS = { name: 100, email: 254, company: 100, message: 5000 } as const;

export type ContactField = "name" | "email" | "company" | "message";
export type ContactInput = Record<ContactField, string>;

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
  for (const field of ["name", "email", "company", "message"] as const) {
    const value = raw[field];
    values[field] = typeof value === "string" ? value.trim() : "";
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return { values, errors };
}
