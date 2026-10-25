// Single source of truth for personal details. Replace placeholders before publishing.
export const profile = {
  name: "Abdalla Milhim",
  title: "Strategic Business Development & Biomedical / Enterprise Technology Leader",
  tagline:
    "I turn technical depth in biomedical engineering into market access, commercial traction, and operating systems that scale.",
  location: "United Arab Emirates",
  email: "abodifalstenii@gmail.com",
  phone: "+971 00 000 0000", // TODO: replace with real number
  whatsapp: "971000000000", // digits only, international format
  linkedin: "https://www.linkedin.com/in/your-handle", // TODO: replace
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
} as const;

export const contactItems = [
  { id: "email", label: "Email", value: profile.email },
  { id: "phone", label: "Phone", value: profile.phone },
  { id: "linkedin", label: "LinkedIn", value: profile.linkedin },
] as const;

export const mailtoHref = (subject = "Discussion request", body = "Hello Abdalla,\n\nI'd like to discuss ") =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const whatsappHref = (text = "Hello Abdalla, I'd like to schedule a short discussion.") =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;

export function buildVCard(): string {
  const [first, ...rest] = profile.name.split(" ");
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${rest.join(" ")};${first};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.title}`,
    `TEL;TYPE=CELL:${profile.phone}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `URL:${profile.linkedin}`,
    `ADR;TYPE=WORK:;;;${profile.location};;;`,
    "END:VCARD",
  ].join("\r\n");
}
