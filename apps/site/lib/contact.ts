import { contact, email, linkedin, resume } from "@/content/site";

export type ContactLink = { key: "resume" | "linkedin"; label: string; href: string };

/** Resume, then LinkedIn when there is one. An empty link is left out, never shown dead. */
export function secondaryLinks(linkedinUrl: string = linkedin): ContactLink[] {
  const links: ContactLink[] = [{ key: "resume", label: contact.resume, href: resume }];
  if (linkedinUrl) links.push({ key: "linkedin", label: contact.linkedin, href: linkedinUrl });
  return links;
}

export const connectHref = `mailto:${email}`;
