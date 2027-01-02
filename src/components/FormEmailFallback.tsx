import { Mail } from "lucide-react";

/* Jan 2, 2027 (owner, from his iPhone): when Cloudflare's verification box cannot load (an ad
   blocker, a weak connection, or an address the site key does not allow, such as a test page),
   the form cannot send, and the page used to keep asking people to complete the box. This says
   so plainly and opens an email that already holds what they typed.
   Used by ShareYourExperience.tsx and Contact.tsx. The words stay on the page as well. */
const INBOX = "info@realpropertyplanning.com";

/* Some mail apps cut off or refuse very long links. Longer text is copied for pasting instead. */
const MAX_LINK = 6000;

const FormEmailFallback = ({ what, subject, body }: { what: string; subject: string; body: () => string }) => {
  const open = async () => {
    const text = body();
    const link = (b: string) => `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(b)}`;
    let href = link(text);
    if (href.length > MAX_LINK) {
      try {
        await navigator.clipboard.writeText(text);
        href = link("(Your words were copied. Paste them here.)\n\n");
      } catch { /* no clipboard: try the long link */ }
    }
    window.location.href = href;
  };
  return (
    <div
      role="alert"
      style={{ background: "#ffffff", border: "2px solid #4a4a4a", borderRadius: 12, padding: "18px 20px" }}
    >
      <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.4, color: "#1c1917" }}>
        The verification box couldn't load, so this form can't send right now.
      </div>
      <div style={{ fontSize: 18, lineHeight: 1.5, color: "#1c1917", paddingTop: 8, paddingBottom: 16 }}>
        You can email {what} instead. The button below opens an email with what you have already written.
      </div>
      <button
        type="button"
        onClick={open}
        style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%", minHeight: 54, padding: "10px 18px", borderRadius: 12, border: "2px solid #0D3A76", background: "#ffffff", color: "#0D3A76", fontSize: 19, fontWeight: 700, cursor: "pointer" }}
      >
        <Mail size={22} aria-hidden="true" />
        Email {what}
      </button>
      <div style={{ fontSize: 17, lineHeight: 1.5, color: "#1c1917", marginTop: 12 }}>
        It goes to {INBOX}. Or refresh the page to try the form again; copy your words first, because refreshing clears them.
      </div>
    </div>
  );
};

export default FormEmailFallback;
