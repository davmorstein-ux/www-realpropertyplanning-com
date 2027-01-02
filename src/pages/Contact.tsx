import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { hubOrganizationSchema } from "@/lib/schema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import iconEmail3d from "@/assets/icons/line/real-estate-email-contact-icon-washington.svg";
import mappin3d from "@/assets/real-estate-service-areas-mappin-washington.webp";
import HeroBandTitle from "@/components/HeroBandTitle";
import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useTranslation } from "react-i18next";
import { FEATURED_APPRAISER, FEATURED_BROKER } from "@/data/featuredProfessionals";
import { GENERAL_INBOX, REASON_VALUES, isContactReason, recipientFor } from "@/data/contactRouting";
import FormEmailFallback from "@/components/FormEmailFallback";
import { trackLead } from "@/lib/leadTracking";
import { getPreviousPage } from "@/lib/navHistory";

// Value sent to the backend is always this fixed English slug,
// regardless of display language, so the email function's expectations
// never change based on which language a visitor filled the form in.
// The display label is looked up via translation at render time.
const ROLE_VALUES = ["family-member", "elder-individual", "professional", "other"] as const;
/* The first question is WHY someone is writing (Sept 2026): it routes the
   message and lets a page's CTA carry the visitor's intent into the form
   through ?reason=<value>. The role question stays as the second one. */
/* The reasons, their order, and who receives each one live in
   src/data/contactRouting.ts (Sept 27, 2026). */

const TURNSTILE_SITE_KEY = "0x4AAAAAAD8Pv43WG0GFRJob";

// Window.turnstile is declared once in src/types/turnstile.d.ts.

const Contact = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [role, setRole] = useState("");
  const [searchParams] = useSearchParams();
  const [reason, setReason] = useState<string>(() => {
    const r = searchParams.get("reason");
    return isContactReason(r) ? r : "";
  });
  const [formLoadedAt] = useState(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState("");
  /* Set when Send is pressed before the human check has passed; shows a plain
     prompt beside the check box (Dec 13, 2026: the button used to be disabled
     until the check passed, but it still looked fully active, so visitors
     pressed it, nothing happened, and they left). */
  const [needsVerify, setNeedsVerify] = useState(false);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  /* The verification box failed to load; cleared if it recovers by itself. */
  const [blocked, setBlocked] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const typed = (key: string) => ((formRef.current ? (new FormData(formRef.current).get(key) as string) : "") || "").trim();
  const turnstileWidgetIdRef = useRef<string | undefined>(undefined);

  // Lazy-load the Turnstile script only on this page, then render the widget
  // once it's ready. Uses polling rather than relying solely on the
  // script's "load" event — that event fires exactly once, ever, so if
  // a visitor had already loaded /contact earlier in the same browsing
  // session, the script tag (and its one-time "load" event) already
  // exists, and a fresh listener attached on a later visit would never
  // fire — silently leaving the widget unrendered and the form stuck.
  useEffect(() => {
    let cancelled = false;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileContainerRef.current || turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token) => {
          setTurnstileToken(token);
          setBlocked(false);
          setNeedsVerify(false);
        },
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => {
          setTurnstileToken("");
          setBlocked(true);
        },
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    if (!document.querySelector('script[src*="turnstile"]')) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      script.defer = true;
      script.onerror = () => {
        if (!cancelled) setBlocked(true);
      };
      document.body.appendChild(script);
    }

    // Poll for window.turnstile becoming available — reliable regardless
    // of whether the script was just added or already existed from an
    // earlier visit.
    const pollInterval = window.setInterval(() => {
      if (cancelled) return;
      if (window.turnstile) {
        window.clearInterval(pollInterval);
        renderWidget();
      }
    }, 150);

    // Safety net: stop polling after 20s so a genuinely blocked/failed
    // script load doesn't poll forever.
    const timeoutId = window.setTimeout(() => {
      window.clearInterval(pollInterval);
      if (!cancelled && !window.turnstile) setBlocked(true);
    }, 20000);

    return () => {
      cancelled = true;
      window.clearInterval(pollInterval);
      window.clearTimeout(timeoutId);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!turnstileToken) {
      setNeedsVerify(true);
      turnstileContainerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      if (blocked) return; // the message beside the box already says what to do
      toast({
        title: t("contactPage.toasts.verificationTitle"),
        description: t("contactPage.toasts.verificationDescription"),
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      role,
      reason,
      /* The edge function that sends the email deploys separately from the
         site, so the reason is also written into the message body: it shows
         up in the inbox whether or not the function has been redeployed. */
      message: `[${t(`contactPage.reasonOptions.${reason}`)}]\n\n${formData.get("message") as string}`,
      source_page: formData.get("source_page") as string,
      /* Still sent under the key the edge function checks; only the DOM
         field name changed. Renaming this key too would need a function
         redeploy, which deploys separately from the site. */
      company_website: formData.get("rpp_hp_field") as string,
      form_loaded_at: formData.get("form_loaded_at") as string,
      turnstile_token: turnstileToken,
    };

    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: payload,
      });

      if (error || data?.error) {
        throw new Error(data?.error || "Failed to send");
      }

      toast({
        title: t("contactPage.toasts.successTitle"),
        description: t("contactPage.toasts.successDescription"),
      });
      /* Analytics lead event, only after the server confirmed the send. The
         source is the in-site page the visitor came from before Contact, so
         reports show which pages produce inquiries. No personal details. */
      trackLead({ reason, recipient: recipientFor(reason), sourcePage: getPreviousPage()?.path.split("?")[0] ?? "(direct to contact)" });
      form.reset();
      setRole("");
      setReason("");
    } catch (err) {
      console.error(err);
      toast({
        title: t("contactPage.toasts.errorTitle"),
        description: t("contactPage.toasts.errorDescription"),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
      setTurnstileToken("");
      if (window.turnstile && turnstileWidgetIdRef.current) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={t("contactPage.seo.title")}
        description={t("contactPage.seo.description")}
        jsonLd={hubOrganizationSchema}
      />
      <BreadcrumbSchema items={[{ name: "Contact", url: "/contact" }]} />
      <Header />
      <main id="main-content">
        <section className="w-full overflow-hidden" style={{ marginTop: 0, paddingTop: 0 }}>
          <div style={{ lineHeight: 0 }}>
<HeroBandTitle as="h1">{t("contactPage.heroTitle")}</HeroBandTitle>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16 lg:py-28 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div>
                {/* One-sentence intro (Oct 25, 2026). paragraph1, the site
                    description, was dropped here because it repeats the
                    homepage; the key stays in the locale files unused. */}
                <p className="font-serif text-2xl text-foreground mb-8 leading-snug">
                  {t("contactPage.intro.paragraph2")}
                </p>

                <div className="space-y-5 mb-8">
                  <div>
                    <p className="mb-1 font-medium text-foreground">{t("contactPage.contactInfo.phoneLabel")}</p>
                    <a
                      href="tel:2069003015"
                      className="inline-flex items-center text-muted-foreground transition-colors hover:text-gold"
                    >
                      <span>(206) 900-3015</span>
                    </a>
                  </div>

                  <div>
                    <p className="mb-1 font-medium text-foreground">{t("contactPage.contactInfo.emailLabel")}</p>
                    <a
                      href="mailto:info@realpropertyplanning.com"
                      className="inline-flex items-center text-muted-foreground transition-colors hover:text-gold"
                    >
                      <img
                        src={iconEmail3d}
                        alt=""
                        aria-hidden="true"
                        className="mr-2 w-5 h-5 shrink-0 object-contain"
                        loading="lazy"
                        sizes="100vw"
                        decoding="async"
                        width={1254}
                        height={1254}
                      />
                      <span>info@realpropertyplanning.com</span>
                    </a>
                  </div>

                  <div>
                    <p className="mb-1 font-medium text-foreground">{t("contactPage.contactInfo.serviceAreasLabel")}</p>
                    <p className="inline-flex items-center text-muted-foreground">
                      <img
                        src={mappin3d}
                        alt=""
                        aria-hidden="true"
                        className="mr-2 w-5 h-5 shrink-0 object-contain"
                        loading="lazy"
                        sizes="100vw"
                        decoding="async"
                        width={1024}
                        height={1024}
                      />
                      <span>{t("contactPage.contactInfo.serviceAreasText")}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-lg border border-border p-6 sm:p-8 lg:p-10">
                  <h2 className="font-serif text-xl font-semibold text-foreground mb-2">{t("contactPage.form.heading")}</h2>
                  <p className="text-muted-foreground mb-6 text-[15px] leading-relaxed">
                    {t("contactPage.form.subtitle")}
                  </p>

                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                    <input
                      type="hidden"
                      name="source_page"
                      value={typeof window !== "undefined" ? window.location.pathname : ""}
                    />
                    <input type="hidden" name="form_loaded_at" value={formLoadedAt} />
                    {/* Honeypot — invisible to real visitors, bots that auto-fill every field trip it */}
                    <div
                      aria-hidden="true"
                      style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
                    >
                      {/* Field name is deliberately meaningless. It used to be
                          "company_website" with a "Company Website" label, and
                          that is exactly why real submissions were being thrown
                          away: Chrome matches autofill on field-name heuristics,
                          treats "company" as a known field type, and has ignored
                          autocomplete="off" for autofill purposes for years.
                          Password managers behave the same way. So the trap was
                          catching people, not bots — every contact submission for
                          twelve days was silently discarded as spam.

                          A bot filling every input still trips this. A human's
                          autofill has nothing to match on. Do not rename it back
                          to anything containing company, website, url, address,
                          phone, name or email. The data-* attributes below are
                          the opt-outs 1Password, LastPass and Dashlane honour. */}
                      <label htmlFor="rpp_hp_field">Leave this field blank</label>
                      <input
                        type="text"
                        id="rpp_hp_field"
                        name="rpp_hp_field"
                        tabIndex={-1}
                        autoComplete="off"
                        data-1p-ignore="true"
                        data-lpignore="true"
                        data-form-type="other"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">{t("contactPage.form.nameLabel")}</Label>
                        <Input
                          id="name"
                          name="name"
                          required
                          aria-required="true"
                          autoComplete="name"
                          placeholder={t("contactPage.form.namePlaceholder")}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">{t("contactPage.form.emailLabel")}</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          aria-required="true"
                          autoComplete="email"
                          placeholder={t("contactPage.form.emailPlaceholder")}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reason">{t("contactPage.form.reasonLabel")}</Label>
                      <Select value={reason} onValueChange={setReason} required>
                        <SelectTrigger id="reason" aria-label={t("contactPage.form.reasonLabel")}>
                          <SelectValue placeholder={t("contactPage.form.reasonSelectPlaceholder")} />
                        </SelectTrigger>
                        <SelectContent>
                          {REASON_VALUES.map((value) => (
                            <SelectItem key={value} value={value}>
                              {t(`contactPage.reasonOptions.${value}`)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">{t("contactPage.form.phoneLabel")}</Label>
                        <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder={t("contactPage.form.phonePlaceholder")} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role">{t("contactPage.form.roleLabel")}</Label>
                        <Select value={role} onValueChange={setRole}>
                          <SelectTrigger id="role" aria-label={t("contactPage.form.roleLabel")}>
                            <SelectValue placeholder={t("contactPage.form.roleSelectPlaceholder")} />
                          </SelectTrigger>
                          <SelectContent>
                            {ROLE_VALUES.map((value) => (
                              <SelectItem key={value} value={value}>
                                {t(`contactPage.roleOptions.${value}`)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">{t("contactPage.form.messageLabel")}</Label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={6}
                        required
                        aria-required="true"
                        placeholder={t("contactPage.form.messagePlaceholder")}
                      />
                    </div>

                    <div ref={turnstileContainerRef} />
                    {blocked && (
                      <FormEmailFallback
                        what="your message"
                        subject={`Message for Real Property Planning${reason ? ` [${reason}]` : ""}`}
                        body={() =>
                          [typed("message"), "", `Name: ${typed("name")}`, `Phone: ${typed("phone") || "Not provided"}`].join("\n")
                        }
                      />
                    )}
                    {needsVerify && !blocked && (
                      <p
                        role="alert"
                        style={{ color: "#9a1c1c", fontWeight: 700, fontSize: "18px", lineHeight: 1.4 }}
                      >
                        {t("contactPage.form.verifyPrompt")}
                      </p>
                    )}

                    {/* Who receives the message, stated before sending (Sept 27, 2026, after an outside audit). */}
                    <p className="text-sm text-muted-foreground text-center" aria-live="polite">
                      {!reason
                        ? t("contactPage.form.recipient.choose")
                        : recipientFor(reason) === "broker"
                          ? t("contactPage.form.recipient.broker", { name: FEATURED_BROKER.name, brokerage: FEATURED_BROKER.brokerage })
                          : recipientFor(reason) === "appraiser"
                            ? t("contactPage.form.recipient.appraiser", { name: FEATURED_APPRAISER.name, firm: FEATURED_APPRAISER.firm })
                            : t("contactPage.form.recipient.general", { email: GENERAL_INBOX })}
                    </p>
                    <p className="text-sm text-muted-foreground text-center">
                      {t("contactPage.form.privacyNote")}
                    </p>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full text-lg font-bold py-7"
                    >
                      {isSubmitting ? t("contactPage.form.sendingButton") : t("contactPage.form.sendButton")}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
