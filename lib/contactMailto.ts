export const CONTACT_EMAIL = "chirosolutionschicago@gmail.com";

export function contactMailto({ name, email, message }: { name: string; email: string; message: string }): string {
  const subject = `Website message from ${name}`;
  const body = `${message}\n\n${name}\n${email}`.replace(/\r?\n/g, "\r\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
