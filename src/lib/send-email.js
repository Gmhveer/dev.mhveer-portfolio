// Delivers contact-form messages to the inbox without a backend of our own.
//
// Provider is picked at build time:
//   1. Web3Forms, when VITE_WEB3FORMS_KEY is set (free key from https://web3forms.com).
//   2. Otherwise FormSubmit (https://formsubmit.co), which needs no account: the very first
//      message triggers a one-time "Activate Form" email to the recipient; once that link
//      is clicked, every later message is delivered.
//
// Messages go to VITE_CONTACT_EMAIL when set, else to the email in resume.json.
import resume from "@/data/resume.json";

const RECIPIENT = import.meta.env.VITE_CONTACT_EMAIL || resume.basics.email;
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const TIMEOUT_MS = 15000;

async function postJson(url, body) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, data };
  } catch (err) {
    if (err.name === "AbortError") throw new Error("The mail server took too long to respond. Please try again.");
    throw new Error("Couldn't reach the mail server. Check your connection and try again.");
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Send one contact message. Resolves on delivery, rejects with a readable Error otherwise.
 * @param {{ name: string, email: string, subject: string, message: string, extra?: Record<string,string> }} msg
 */
export async function sendContactEmail({ name, email, subject, message, extra = {} }) {
  const fullSubject = `Portfolio: ${subject}`;

  if (WEB3FORMS_KEY) {
    const { ok, data } = await postJson("https://api.web3forms.com/submit", {
      access_key: WEB3FORMS_KEY,
      from_name: "Portfolio contact form",
      subject: fullSubject,
      name,
      email,
      replyto: email,
      message,
      ...extra,
    });
    if (!ok || !data.success) throw new Error(data.message || "The message couldn't be sent. Please try again.");
    return;
  }

  const { ok, data } = await postJson(`https://formsubmit.co/ajax/${RECIPIENT}`, {
    _subject: fullSubject,
    _template: "table",
    _captcha: "false",
    name,
    email,
    subject,
    message,
    ...extra,
  });
  // FormSubmit answers with the string "true"/"false"
  if (!ok || String(data.success) !== "true") {
    throw new Error(data.message || "The message couldn't be sent. Please try again.");
  }
}
