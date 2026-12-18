import { test } from "node:test";
import assert from "node:assert/strict";
import { CONTACT_PURPOSES, validateContact, validateField } from "./contact.ts";

test("valid input → no errors, values trimmed", () => {
  const { values, errors } = validateContact({ name: "  Ana ", email: "ana@example.com", purpose: " job ", message: " Hi " });
  assert.deepEqual(errors, {});
  assert.equal(values.name, "Ana");
  assert.equal(values.message, "Hi");
  assert.equal(values.purpose, "job");
});

test("whitespace-only fields → an error for each required field", () => {
  const { errors } = validateContact({ name: "  ", email: " ", purpose: " ", message: "\n\t" });
  assert.deepEqual(errors, {
    name: "Enter your name.",
    email: "Enter your email address.",
    purpose: "Choose what this is about.",
    message: "Write a message.",
  });
});

test("email without @ or domain dot → bad-email error", () => {
  for (const email of ["ana", "ana@x"]) {
    assert.equal(validateField("email", email), "Enter an email address like name@example.com.");
  }
});

test("over-long → limit error", () => {
  assert.equal(validateField("name", "a".repeat(101)), "Keep this under 100 characters.");
  assert.equal(validateField("message", "a".repeat(5001)), "Keep this under 5,000 characters.");
});

test("non-string values → treated as empty", () => {
  const { values, errors } = validateContact({ name: 42, email: null, message: undefined });
  assert.deepEqual(values, { name: "", email: "", company: "", purpose: "", message: "" });
  assert.equal(errors.name, "Enter your name.");
});

test("company is optional: left out or blank → no error, empty value", () => {
  const { values, errors } = validateContact({ name: "Ana", email: "ana@example.com", purpose: "other", message: "Hi", company: "  " });
  assert.deepEqual(errors, {});
  assert.equal(values.company, "");
  assert.equal(validateField("company", ""), undefined);
});

test("company is trimmed, and over 100 characters → limit error", () => {
  const { values } = validateContact({ name: "Ana", email: "ana@example.com", message: "Hi", company: " Acme " });
  assert.equal(values.company, "Acme");
  assert.equal(validateField("company", "a".repeat(101)), "Keep this under 100 characters.");
});

test("purpose: every listed option is accepted", () => {
  assert.deepEqual(CONTACT_PURPOSES.map((p) => p.value), ["job", "project", "other"]);
  for (const { value } of CONTACT_PURPOSES) assert.equal(validateField("purpose", value), undefined);
});

test("purpose: blank or not one of the options → choose error", () => {
  for (const value of ["", "  ", "spam", "Job"]) {
    assert.equal(validateField("purpose", value), "Choose what this is about.");
  }
});
