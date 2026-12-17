export function maskContactEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!user || !domain) return "***";
  const prefix = user.slice(0, Math.min(2, user.length));
  return `${prefix}***@${domain}`;
}
