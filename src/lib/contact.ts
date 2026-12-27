export type ContactField = "name" | "email" | "site" | "service" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const contactLimits = { name: 80, email: 120, site: 200, message: 4000 } as const;

/** Optional "what do you need" choices. Values are stable; labels are shown to people. */
export const serviceOptions = [
  { value: "", label: "Not sure yet" },
  { value: "email", label: "Contact form repair, one site" },
  { value: "email-five", label: "Contact form repair, five sites" },
  { value: "check", label: "Accessibility check" },
  { value: "fix", label: "Accessibility check and fix" },
] as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** A website address with or without https://, like www.example.com or https://example.com/shop. */
const sitePattern = /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const site = values.site.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Enter your name.";
  else if (name.length > contactLimits.name) errors.name = `Keep your name under ${contactLimits.name} characters.`;

  if (!email) errors.email = "Enter your email address.";
  else if (!emailPattern.test(email) || email.length > contactLimits.email)
    errors.email = "Enter a valid email address, like name@example.com.";

  if (site && (site.length > contactLimits.site || !sitePattern.test(site)))
    errors.site = "Enter the website address, like example.com, or leave it blank.";

  if (!serviceOptions.some((o) => o.value === values.service)) errors.service = "Choose one of the options.";

  if (!message) errors.message = "Write a message.";
  else if (message.length < 10) errors.message = "Add a little more detail (at least 10 characters).";
  else if (message.length > contactLimits.message)
    errors.message = `Keep the message under ${contactLimits.message} characters.`;

  return errors;
}

export type ContactState = {
  status: "idle" | "success" | "error" | "unavailable";
  message?: string;
  errors?: ContactErrors;
  values?: ContactValues;
};
