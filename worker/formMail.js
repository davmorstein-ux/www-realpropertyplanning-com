/**
 * The site's form mail (Jan 2, 2027; owner: move it off the Supabase project that Lovable
 * controls). POST /api/send-message, used by Contact, Share Your Experience and the AFH Caregiver
 * Board through src/lib/sendForm.ts. It replaces supabase/functions/send-contact-email.
 *
 * Two secrets on this Worker (Cloudflare > Workers > realpropertyplanning > Settings > Variables
 * and Secrets, type Secret): RESEND_API_KEY and TURNSTILE_SECRET_KEY. Until both exist this
 * answers 503 "not_configured" BEFORE using the visitor's one-time Turnstile token, and the page
 * falls back to the old function with the same token.
 *
 * Rules:
 * - Nothing is ever thrown away silently. In August 2026 a browser's autofill filled the hidden
 *   spam field and real messages vanished for twelve days behind a "thank you". Turnstile is the
 *   real defence; the hidden field and the 3-second check now only mark the subject line.
 * - The recipient comes from the reason (src/data/contactRouting.ts), never from the request.
 * - The thank-you holds no text the sender typed, so the form cannot mail anyone else's words or
 *   links to a stranger. If it fails, the form still succeeds.
 * - Logs carry no names, addresses or message text.
 */
import { CONTACT_REASONS, RECIPIENT_EMAIL } from "../src/data/contactRouting";

const FROM = "Real Property Planning <contact@realpropertyplanning.com>";
const SHARE_PAGE = "/share-your-experience";
const MAX_BODY = 60_000;

const reply = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const esc = (v, max) =>
  String(v ?? "").slice(0, max).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const line = (v, max) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

export const THANKS = {
  testimonial: {
    subject: "Thank you for sharing your experience",
    lines: [
      "Thank you for taking the time to share your experience with Real Property Planning. It was received.",
      "Nothing is published automatically. Your words will be read first, and you will hear back before they appear anywhere.",
    ],
  },
  feedback: {
    subject: "Thank you for your feedback",
    lines: ["Thank you for your feedback on Real Property Planning. It was received.", "It is private and will not be published."],
  },
  contact: {
    subject: "Your message was received",
    lines: ["Thank you for contacting Real Property Planning. Your message was received and will be read."],
  },
};

const thanksHtml = (lines) => `<div style="font-family:Arial,sans-serif;font-size:18px;line-height:1.6;color:#1c1917;max-width:560px;">
${lines.map((l) => `<p style="margin:0 0 16px;">${l}</p>`).join("\n")}
<p style="margin:0 0 16px;">If you need to add anything, reply to this email.</p>
<p style="margin:0 0 16px;"><strong>Real Property Planning</strong><br><a href="https://realpropertyplanning.com" style="color:#0D3A76;">realpropertyplanning.com</a></p>
<p style="margin:0;font-size:15px;color:#44403c;">You are receiving this because this address was entered on a form at realpropertyplanning.com. If that wasn't you, no action is needed.</p>
</div>`;

const sendMail = (key, mail) =>
  fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, ...mail }),
  });

export async function handleFormMail(request, env, ctx) {
  if (request.method !== "POST") return reply({ error: "Method not allowed" }, 405);
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return reply({ error: "Not allowed" }, 403);
  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET_KEY) return reply({ error: "not_configured" }, 503);

  let d;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return reply({ error: "That message is too long to send. Please shorten it." }, 413);
    d = JSON.parse(raw);
  } catch {
    return reply({ error: "Something went wrong. Please try again." }, 400);
  }
  const email = line(d?.email, 254);
  if (!line(d?.name, 200) || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || !String(d?.message ?? "").trim())
    return reply({ error: "Please fill in your name, email, and message." }, 400);
  if (!d.turnstile_token) return reply({ error: "Verification required. Please try again." }, 400);

  try {
    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: d.turnstile_token }),
    }).then((r) => r.json());
    if (!check.success) {
      console.log("form-mail: verification failed", JSON.stringify(check["error-codes"] ?? []));
      return reply({ error: "Verification failed. Please refresh the page and try again." }, 400);
    }

    const isShare = d.source_page === SHARE_PAGE;
    const kind = !isShare ? "contact" : d.role === "private feedback" ? "feedback" : "testimonial";
    const loadedAt = Number(d.form_loaded_at);
    const doubtful = Boolean(d.company_website) || (loadedAt > 0 && Date.now() - loadedAt < 3000);
    const reason = line(d.reason, 100);
    const routed = CONTACT_REASONS.find((r) => r.value === reason)?.recipient ?? "general";
    /* Share Your Experience also goes to the brokerage inbox: on Jan 2, 2027 it was the one
       address where form mail had been confirmed to arrive. */
    const to = isShare ? [RECIPIENT_EMAIL.general, RECIPIENT_EMAIL.broker] : [RECIPIENT_EMAIL[routed]];
    const label = { contact: "New contact form message from", testimonial: "New testimonial from", feedback: "New private feedback from" }[kind];

    const sent = await sendMail(env.RESEND_API_KEY, {
      to,
      reply_to: email,
      subject: `${doubtful ? "[possible spam] " : ""}${label} ${line(d.name, 200)}${!isShare && reason ? ` [${reason}]` : ""}`,
      html: `<h2>${label} ${esc(d.name, 200)}</h2>
<p><strong>Email:</strong> ${esc(email, 254)}</p>
<p><strong>Phone:</strong> ${d.phone ? esc(d.phone, 50) : "Not provided"}</p>
<p><strong>Reason:</strong> ${reason ? esc(reason, 100) : "Not specified"}</p>
<p><strong>I am a:</strong> ${d.role ? esc(d.role, 100) : "Not specified"}</p>
<p><strong>Message:</strong></p><p>${esc(d.message, 20_000).replace(/\n/g, "<br>")}</p><hr>
<p style="color:#555;font-size:13px;">Submitted from: ${esc(d.source_page || "/contact", 300)}</p>`,
    });
    if (!sent.ok) {
      console.error("form-mail: Resend refused the message", sent.status, (await sent.text()).slice(0, 300));
      return reply({ error: "Message could not be sent. Please try again." }, 502);
    }
    const { id } = await sent.json().catch(() => ({}));
    console.log("form-mail: accepted", kind, id ?? "no id", doubtful ? "possible spam" : "");

    if (!doubtful) {
      ctx.waitUntil(
        sendMail(env.RESEND_API_KEY, { to: [email], reply_to: RECIPIENT_EMAIL.general, subject: THANKS[kind].subject, html: thanksHtml(THANKS[kind].lines) })
          .then((r) => { if (!r.ok) console.error("form-mail: thank-you refused", r.status); })
          .catch(() => console.error("form-mail: thank-you failed")),
      );
    }
    return reply({ success: true });
  } catch (err) {
    console.error("form-mail: error", err instanceof Error ? err.message : "unknown");
    return reply({ error: "Something went wrong. Please try again." }, 500);
  }
}
