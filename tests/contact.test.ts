import { describe, expect, it } from "vitest";
import { contactLimits, validateContact, type ContactValues } from "@/lib/contact";

const valid: ContactValues = {
  name: "Ada",
  email: "ada@example.com",
  store: "",
  service: "",
  message: "This is a long enough message.",
};

describe("validateContact", () => {
  it("accepts valid input", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it("flags empty fields", () => {
    const errors = validateContact({ name: " ", email: "", store: "", service: "", message: "" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });

  it.each(["no-at.com", "a@b", "a b@c.com", "a@b.c"])("rejects email %s", (email) => {
    expect(validateContact({ ...valid, email }).email).toBeDefined();
  });

  it("rejects short message", () => {
    expect(validateContact({ ...valid, message: "short" }).message).toMatch(/at least 10/);
  });

  it("enforces max lengths", () => {
    const errors = validateContact({
      name: "x".repeat(contactLimits.name + 1),
      email: valid.email,
      store: `${"x".repeat(contactLimits.store)}.com`,
      service: "",
      message: "x".repeat(contactLimits.message + 1),
    });
    expect(Object.keys(errors).sort()).toEqual(["message", "name", "store"]);
  });

  it("trims before measuring", () => {
    expect(validateContact({ ...valid, name: `  ${"x".repeat(contactLimits.name)}  ` })).toEqual({});
  });

  it.each(["yourstore.com", "https://shop.example.co.uk/collections", "http://example.com"])("accepts store %s", (store) => {
    expect(validateContact({ ...valid, store })).toEqual({});
  });

  it.each(["not a url", "localhost", "https://"])("rejects store %s", (store) => {
    expect(validateContact({ ...valid, store }).store).toBeDefined();
  });

  it("accepts the listed services and rejects anything else", () => {
    expect(validateContact({ ...valid, service: "fix" })).toEqual({});
    expect(validateContact({ ...valid, service: "free-audit" }).service).toBeDefined();
  });
});
