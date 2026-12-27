export const PRIVACY_URL = "https://breathbro.app/privacy.html";
export const TERMS_URL = "https://breathbro.app/tos.html";
/** Public contact address, also on the Terms and Privacy pages. Where it goes is set in the domain's DNS. */
export const FEEDBACK_EMAIL = "hello@breathbro.app";

/** Opens a new email with the app and system version filled in, so a report is useful as sent. */
export function feedbackMailUrl(app: { version: string | null; system: string }): string {
  const subject = "Breath Bro feedback";
  const body = `\n\n\nApp ${app.version ?? "unknown"}, ${app.system}`;
  return `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
