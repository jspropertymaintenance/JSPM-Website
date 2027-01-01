import { REPLY_TIME, audiences, enquirySources, trades } from "./site";

// Every form here must also be declared in public/__forms.html so Netlify
// registers it at deploy time. Keep the field names in sync.

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "photos";
  options?: string[];
  required?: boolean;
  autoComplete?: string;
  half?: boolean;
  max?: number; // photos: most files allowed
  groupLabel?: string; // heading shown above this field's row
};

export type FormConfig = {
  name: string;
  fields: Field[];
  submitLabel: string;
  successTitle: string;
  successText: string;
  // Notification email subject; {field} is replaced with that field's value.
  subject?: string;
  // Meta Pixel event sent after a successful submission (only with consent).
  pixelEvent?: { name: string; params: Record<string, string> };
};

const tradeOptions = [...trades.map((t) => t.title), "Multiple trades", "Not sure"];

export const quoteForm: FormConfig = {
  name: "quote",
  submitLabel: "Request my quote",
  successTitle: "Thanks, your request is in.",
  successText: `${REPLY_TIME} We'll review the details and come back to you with next steps.`,
  subject: "New quote request – {service} – {postcode}",
  pixelEvent: { name: "Lead", params: { content_name: "Request a quote" } },
  fields: [
    { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
    { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", half: true },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    {
      name: "door_number",
      label: "Door number",
      required: true,
      half: true,
      groupLabel: "Address of the property where the work is needed",
    },
    { name: "street", label: "Street", required: true, autoComplete: "address-line1", half: true },
    { name: "town", label: "Town", required: true, autoComplete: "address-level2", half: true },
    { name: "postcode", label: "Postcode", required: true, autoComplete: "postal-code", half: true },
    {
      name: "client_type",
      label: "I am a",
      type: "select",
      options: [...audiences.map((a) => a.title), "Other"],
      required: true,
      half: true,
    },
    { name: "service", label: "Service needed", type: "select", options: tradeOptions, required: true, half: true },
    {
      name: "urgency",
      label: "How soon do you need it?",
      type: "select",
      options: ["Urgent (within 48 hours)", "Within a week", "Within a month", "Flexible / planning ahead"],
      required: true,
    },
    { name: "message", label: "Tell us about the job", type: "textarea", required: true },
    { name: "photos", label: "Photos of the job", type: "photos", max: 5 },
    {
      name: "enquiry_source",
      label: "How did you hear about us?",
      type: "select",
      options: enquirySources,
      required: true,
    },
    { name: "referred_by", label: "Who referred you? (name and phone or email)" },
  ],
};

export const contactForm: FormConfig = {
  name: "contact",
  submitLabel: "Send message",
  successTitle: "Message sent.",
  successText: `Thanks for getting in touch. ${REPLY_TIME}`,
  subject: "New contact message – {name}",
  pixelEvent: { name: "Contact", params: { content_name: "Contact form" } },
  fields: [
    { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
    { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", half: true },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "message", label: "Message", type: "textarea", required: true },
    { name: "referred_by", label: "Who referred you? (name and phone or email)" },
  ],
};
