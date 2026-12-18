import { test } from "node:test";
import assert from "node:assert/strict";
import { validateContact, validateField } from "./contact.ts";

test("valid input → no errors, values trimmed", () => {
  const { values, errors } = validateContact({ name: "  Ana ", email: "ana@example.com", message: " Hi " });
  assert.deepEqual(errors, {});
  assert.equal(values.name, "Ana");
  assert.equal(values.message, "Hi");
});

test("whitespace-only fields → all three empty errors", () => {
  const { errors } = validateContact({ name: "  ", email: " ", message: "\n\t" });
  assert.deepEqual(errors, {
    name: "Enter your name.",
    email: "Enter your email address.",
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
  assert.deepEqual(values, { name: "", email: "", company: "", message: "" });
  assert.equal(errors.name, "Enter your name.");
});

test("company is optional: left out or blank → no error, empty value", () => {
  const { values, errors } = validateContact({ name: "Ana", email: "ana@example.com", message: "Hi", company: "  " });
  assert.deepEqual(errors, {});
  assert.equal(values.company, "");
  assert.equal(validateField("company", ""), undefined);
});

test("company is trimmed, and over 100 characters → limit error", () => {
  const { values } = validateContact({ name: "Ana", email: "ana@example.com", message: "Hi", company: " Acme " });
  assert.equal(values.company, "Acme");
  assert.equal(validateField("company", "a".repeat(101)), "Keep this under 100 characters.");
});
