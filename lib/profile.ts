// Single source of truth for personal details. Replace placeholders before publishing.
export const profile = {
  name: "Abdalla Milhim",
  title: "Biomedical Engineer | Medical Technology Business Development",
  tagline:
    "I turn clinical and technical depth into hospital adoption: custom implants in the operating room, AI MRI software across a national market, and the systems that keep both running.",
  location: "Kuwait",
  email: "abdallahmilhim02@gmail.com",
  phone: "+965 9417 4686",
  whatsapp: "96594174686", // digits only, international format
  linkedin: "", // add profile URL to show it in the contact modal and vCard
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://executive-portfolio-lac.vercel.app",
} as const;

export const contactItems = [
  { id: "email", label: "Email", value: profile.email },
  { id: "phone", label: "Phone", value: profile.phone },
  ...(profile.linkedin ? [{ id: "linkedin", label: "LinkedIn", value: profile.linkedin }] : []),
];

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
    ...(profile.linkedin ? [`URL:${profile.linkedin}`] : []),
    `ADR;TYPE=WORK:;;;${profile.location};;;`,
    "END:VCARD",
  ].join("\r\n");
}
