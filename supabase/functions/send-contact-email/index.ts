import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const TO_EMAIL = "info@realpropertyplanning.com";

/* Routing by the form's first question (Sept 27, 2026). This is a copy of
   src/data/contactRouting.ts, which this function cannot import because it
   deploys separately. src/test/contactRouting.test.ts fails if they drift.
   The recipient is chosen here from the reason slug, never taken from the
   request, so a visitor cannot direct mail to an arbitrary address. */
const RECIPIENT_EMAIL: Record<string, string> = {
  general: "info@realpropertyplanning.com",
  broker: "dave.stein@exprealty.com",
  appraiser: "david@realpropertyplanning.com",
};
const REASON_RECIPIENT: Record<string, string> = {
  "estate-property": "broker",
  "sell-or-value": "broker",
  "appraisal": "appraiser",
  "afh-buy-sell": "broker",
  "aging-parent": "general",
  "find-professional": "general",
  "afh-question": "general",
  "join-network": "general",
  "site-question": "general",
  "other": "general",
};

/* Jan 2, 2027 (owner: "The sender should at least receive a thank you note", after his own test
   reached no inbox). Two additions:
   1. Share Your Experience messages go to info@ AND to the brokerage inbox, the one address where
      form mail has been confirmed to arrive.
   2. The sender gets a short thank-you. It is fixed text with nothing the sender typed in it, so the
      form cannot be used to mail someone else's words or links to a stranger. It is sent only after
      the main message was accepted, and a failure here never fails the form. */
const SHARE_PAGE = "/share-your-experience";
const THANKS = {
  testimonial: {
    subject: "Thank you for sharing your experience",
    lines: [
      "Thank you for taking the time to share your experience with Real Property Planning. It was received.",
      "Nothing is published automatically. Your words will be read first, and you will hear back before they appear anywhere.",
    ],
  },
  private: {
    subject: "Thank you for your feedback",
    lines: [
      "Thank you for your feedback on Real Property Planning. It was received.",
      "It is private and will not be published.",
    ],
  },
  contact: {
    subject: "Your message was received",
    lines: [
      "Thank you for contacting Real Property Planning. Your message was received and will be read.",
    ],
  },
};
const thanksHtml = (lines: string[]) => `
  <div style="font-family:Arial,sans-serif;font-size:18px;line-height:1.6;color:#1c1917;max-width:560px;">
    ${lines.map((l) => `<p style="margin:0 0 16px;">${l}</p>`).join("")}
    <p style="margin:0 0 16px;">If you need to add anything, reply to this email.</p>
    <p style="margin:0 0 16px;"><strong>Real Property Planning</strong><br>
    <a href="https://realpropertyplanning.com" style="color:#0D3A76;">realpropertyplanning.com</a></p>
    <p style="margin:0;font-size:15px;color:#44403c;">You are receiving this because this address was entered on a form at realpropertyplanning.com. If that wasn't you, no action is needed.</p>
  </div>`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, role, reason, message, source_page, company_website, form_loaded_at, turnstile_token } =
      await req.json();

    // Honeypot: real visitors never see or fill this field. Bots that
    // auto-fill every input on the form will trip it.
    if (company_website) {
      console.log("Blocked contact form submission: honeypot field was filled");
      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Timing check: a real visitor needs at least a few seconds to read
    // the form and type a message. Submissions faster than that are
    // almost always scripted.
    const loadedAt = Number(form_loaded_at);
    if (loadedAt && Date.now() - loadedAt < 3000) {
      console.log("Blocked contact form submission: submitted too quickly to be human");
      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Cloudflare Turnstile verification — the primary bot defense. A
    // request with no token, or an invalid one, is rejected outright.
    // Any real submission from the actual site will always have a valid
    // token, so this also catches bots that skip the frontend entirely
    // and hit this endpoint directly.
    const turnstileSecret = Deno.env.get("TURNSTILE_SECRET_KEY");
    if (!turnstileSecret) {
      console.error("TURNSTILE_SECRET_KEY is not set");
      return new Response(JSON.stringify({ error: "Server is not configured yet." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!turnstile_token) {
      return new Response(JSON.stringify({ error: "Verification required. Please try again." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const verifyResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: turnstileSecret, response: turnstile_token }),
    });
    const verifyResult = await verifyResponse.json();

    if (!verifyResult.success) {
      console.log("Blocked contact form submission: Turnstile verification failed", verifyResult["error-codes"]);
      return new Response(JSON.stringify({ error: "Verification failed. Please refresh the page and try again." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: "Please fill in your name, email, and message." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const apiKey = Deno.env.get("RESEND_API_KEY");
    if (!apiKey) {
      console.error("RESEND_API_KEY is not set");
      return new Response(JSON.stringify({ error: "Server is not configured yet." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Escape every visitor-supplied value before it goes into the HTML email,
    // so nobody can inject markup or links into the message recipients read.
    const esc = (v: unknown, max = 5000) =>
      String(v ?? "")
        .slice(0, max)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    const html = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${esc(name, 200)}</p>
      <p><strong>Email:</strong> ${esc(email, 254)}</p>
      <p><strong>Phone:</strong> ${phone ? esc(phone, 50) : "Not provided"}</p>
      <p><strong>Reason:</strong> ${reason ? esc(reason, 100) : "Not specified"}</p>
      <p><strong>I am a:</strong> ${role ? esc(role, 100) : "Not specified"}</p>
      <p><strong>Message:</strong></p>
      <p>${esc(message, 10000).replace(/\n/g, "<br>")}</p>
      <hr>
      <p style="color:#888;font-size:12px;">Submitted from: ${source_page ? esc(source_page, 300) : "realpropertyplanning.com/contact"}</p>
    `;

    const isShare = source_page === SHARE_PAGE;
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Real Property Planning <contact@realpropertyplanning.com>",
        to: isShare
          ? [TO_EMAIL, RECIPIENT_EMAIL.broker]
          : [RECIPIENT_EMAIL[REASON_RECIPIENT[String(reason)] ?? "general"] ?? TO_EMAIL],
        reply_to: email,
        subject: `New Contact Form Message from ${String(name).replace(/[\r\n]+/g, " ").slice(0, 200)}${reason ? ` [${String(reason).replace(/[\r\n]+/g, " ").slice(0, 100)}]` : ""}`,
        html,
      }),
    });

    if (!emailResponse.ok) {
      const errText = await emailResponse.text();
      console.error("Resend API error:", errText);
      return new Response(JSON.stringify({ error: "Message could not be sent. Please try again." }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const sent = await emailResponse.json().catch(() => ({}));
    console.log("Form email accepted by Resend:", sent?.id ?? "no id", isShare ? "share" : "contact"); // no personal details

    try {
      const note = isShare ? (role === "private feedback" ? THANKS.private : THANKS.testimonial) : THANKS.contact;
      const thanks = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Real Property Planning <contact@realpropertyplanning.com>",
          to: [String(email).trim()],
          reply_to: TO_EMAIL,
          subject: note.subject,
          html: thanksHtml(note.lines),
        }),
      });
      if (!thanks.ok) console.error("Thank-you email not accepted:", thanks.status);
    } catch (err) {
      console.error("Thank-you email failed:", err);
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("send-contact-email error:", err);
    return new Response(JSON.stringify({ error: "Something went wrong. Please try again." }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
