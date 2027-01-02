import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { trackTestimonialSubmitted } from "@/lib/siteTracking";
import { supabase } from "@/integrations/supabase/client";
import { FEATURED_BROKER } from "@/data/featuredProfessionals";

import FormEmailFallback from "@/components/FormEmailFallback";
import RppArrow from "@/components/RppArrow";
const TURNSTILE_SITE_KEY = "0x4AAAAAAD8Pv43WG0GFRJob";

/* Dec 20, 2026: "Your situation" became a required list (was an optional free
   text box) so testimonials can be sorted and labelled honestly: a past
   brokerage client's words stay identifiable as a client review, and a
   colleague's as a professional perspective with the relationship disclosed. */
const SITUATION_OPTIONS = [
  "Family member or caregiver",
  "Executor or trustee",
  "Planning ahead for myself",
  "Website visitor",
  "Past real estate or appraisal client",
  "Real estate colleague",
  "Professional (attorney, CPA, advisor, care manager)",
  "Other",
];

const CREDIT_OPTIONS = [
  { value: "full-name", label: "My full name" },
  { value: "first-name", label: "First name only" },
  { value: "first-initial", label: "First name and last initial" },
  { value: "city-only", label: "Just my city (no name)" },
  { value: "anonymous", label: "Anonymous" },
] as const;

/* Dec 30, 2026: the Send button used to stay grey until the permission box was
   ticked and Turnstile passed, with nothing saying why (same problem the contact
   form had). It is now always clickable; a press names the first missing item,
   beside that item and again above the button. Permission became a yes/no
   choice so someone can send private feedback without agreeing to publication. */
type Missing = "name" | "email" | "relationship" | "testimonial" | "permission" | "credit" | "verify";

const MISSING_TEXT: Record<Missing, string> = {
  name: "Please enter your name.",
  email: "Please enter your email address, such as name@example.com.",
  relationship: "Please choose your situation from the list.",
  testimonial: "Please write a few words about your experience.",
  permission: "Please choose whether your words may be published.",
  credit: "Please choose how you would like to be credited.",
  verify: "Please complete the verification box, then press Send my story again.",
};

const MissingNote = ({ text }: { text: string }) => (
  /* A div, not a p: index.css forces paragraph colour and weight in main. */
  <div
    style={{
      color: "#8f1414",
      background: "#fdf0f0",
      borderLeft: "4px solid #b42318",
      borderRadius: 6,
      padding: "10px 14px",
      fontSize: 17,
      fontWeight: 700,
      lineHeight: 1.45,
      marginTop: 10,
    }}
  >
    {text}
  </div>
);

const ShareYourExperience = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [credit, setCredit] = useState("");
  const [permission, setPermission] = useState<"" | "yes" | "no">("");
  const [missing, setMissing] = useState<Missing | null>(null);
  const [formLoadedAt] = useState(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  /* The verification box failed to load; cleared if it recovers by itself. */
  const [blocked, setBlocked] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const typed = (key: string) => ((formRef.current ? (new FormData(formRef.current).get(key) as string) : "") || "").trim();
  const turnstileWidgetIdRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileContainerRef.current || turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token) => {
          setTurnstileToken(token);
          setBlocked(false);
          setMissing((m) => (m === "verify" ? null : m));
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

    const pollInterval = window.setInterval(() => {
      if (cancelled) return;
      if (window.turnstile) {
        window.clearInterval(pollInterval);
        renderWidget();
      }
    }, 150);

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

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const filled = (key: string) => ((formData.get(key) as string) || "").trim();

    const firstMissing: Missing | null = !filled("name")
      ? "name"
      : !/^\S+@\S+\.\S+$/.test(filled("email"))
        ? "email"
        : !filled("relationship")
          ? "relationship"
          : !filled("testimonial")
            ? "testimonial"
            : !permission
              ? "permission"
              : permission === "yes" && !credit
                ? "credit"
                : !turnstileToken
                  ? "verify"
                  : null;

    setMissing(firstMissing);
    if (firstMissing) {
      const target =
        firstMissing === "verify"
          ? turnstileContainerRef.current
          : document.getElementById(firstMissing === "permission" ? "permission-yes" : firstMissing);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const mayPublish = permission === "yes";
    setIsSubmitting(true);

    const testimonial = (formData.get("testimonial") as string) || "";
    const city = (formData.get("city") as string) || "Not provided";
    const relationship = (formData.get("relationship") as string) || "Not specified";
    /* Set by the "Did this help?" line (src/components/HelpedPrompt.tsx). */
    const fromPage = new URLSearchParams(window.location.search).get("from") || "";
    const helpedBy = /^\/[\w\-/]{0,120}$/.test(fromPage) ? fromPage : "Not given";
    const creditLabel = CREDIT_OPTIONS.find((o) => o.value === credit)?.label || "Not specified";

    const message = [
      mayPublish ? "MAY BE PUBLISHED: YES" : "MAY BE PUBLISHED: NO. PRIVATE FEEDBACK, DO NOT PUBLISH.",
      "",
      testimonial,
      "",
      "----------------------------------------",
      mayPublish ? "TESTIMONIAL SUBMISSION" : "PRIVATE FEEDBACK",
      ...(mayPublish ? [`Wants to be credited as: ${creditLabel}`] : []),
      `City: ${city}`,
      `Situation: ${relationship}`,
      `Page that helped: ${helpedBy}`,
      mayPublish
        ? "Permission to publish: YES, chosen on the form"
        : "Permission to publish: NO, chosen on the form",
    ].join("\n");

    const payload = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: "",
      role: mayPublish ? "testimonial" : "private feedback",
      /* Jan 2, 2027 (owner): shown in the email's subject line as [testimonial] or [private
         feedback], so these stand out from contact messages. send-contact-email sends any reason
         it has no route for to info@. */
      reason: mayPublish ? "testimonial" : "private feedback",
      message,
      source_page: "/share-your-experience",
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
        title: "Thank you — it was received",
        description: mayPublish
          ? "Your words came through. Nothing is published automatically; it will be read, and you will hear back before it appears anywhere."
          : "Your feedback came through. It is private and will not be published.",
      });
      if (mayPublish) trackTestimonialSubmitted(); // after the server confirmed; never the content
      form.reset();
      setCredit("");
      setPermission("");
    } catch (err) {
      console.error(err);
      toast({
        title: "That didn't send",
        description: "Something went wrong on the site's end. Please try again, or email info@realpropertyplanning.com.",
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
        title="Share Your Experience | Real Property Planning"
        description={`Share how ${FEATURED_BROKER.role} helped. Your words may be published on the testimonials page, only with your permission and only as you asked to be credited.`}
        canonical="https://realpropertyplanning.com/share-your-experience"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://realpropertyplanning.com/" },
          { name: "Testimonials", url: "https://realpropertyplanning.com/testimonials" },
          { name: "Share Your Experience", url: "https://realpropertyplanning.com/share-your-experience" },
        ]}
      />
      <Header />

      <main id="main-content">
        <section className="py-12 lg:py-20 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
              <div className="mb-8">
                <h1
                  style={{
                    fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                    fontSize: "clamp(30px, 4vw, 46px)",
                    fontWeight: 600,
                    color: "#272421",
                    lineHeight: 1.15,
                    margin: "0 0 0.75rem",
                  }}
                >
                  Share your experience
                </h1>
                <p className="text-foreground leading-relaxed">
                  If something here helped you — a guide, a calculator, a conversation, an introduction to the right
                  professional — hearing about it is always welcome. A few sentences is plenty.
                </p>
              </div>

              <div className="bg-card rounded-lg border border-border p-6 sm:p-8 lg:p-10">
                <div
                  style={{
                    borderLeft: "4px solid #1B3A6B",
                    background: "#faf7f2",
                    borderRadius: 8,
                    padding: "14px 18px",
                    marginBottom: "1.75rem",
                  }}
                >
                  <p className="text-foreground text-[16px] leading-relaxed" style={{ margin: 0 }}>
                    <strong>Nothing is published automatically.</strong> What you write arrives by email and is read first.
                    If it is used, it is published exactly as you asked to be credited — never more.
                  </p>
                </div>

                <form
                  ref={formRef}
                  noValidate
                  onSubmit={handleSubmit}
                  onChange={(e) => {
                    const id = (e.target as HTMLElement).id;
                    setMissing((m) => (m && id === m ? null : m));
                  }}
                  className="space-y-6"
                >
                  <input type="hidden" name="form_loaded_at" value={formLoadedAt} />
                  <div
                    aria-hidden="true"
                    style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
                  >
                    {/* Meaningless field name on purpose — see Contact.tsx for
                        the full reasoning. Short version: this was named
                        "company_website", Chrome autofilled it, and the edge
                        function threw the submission away as a bot. Do not
                        rename it back to anything a browser recognises. */}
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
                      <Label htmlFor="name">Your name</Label>
                      <Input id="name" name="name" required aria-required="true" aria-invalid={missing === "name"} autoComplete="name" />
                      {missing === "name" && <MissingNote text={MISSING_TEXT.name} />}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        aria-required="true"
                        autoComplete="email"
                        aria-invalid={missing === "email"}
                        placeholder="name@example.com"
                      />
                      {missing === "email" && <MissingNote text={MISSING_TEXT.email} />}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="city">City (optional)</Label>
                      <Input id="city" name="city" placeholder="e.g., Everett" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="relationship">Your situation</Label>
                      <select
                        id="relationship"
                        name="relationship"
                        required
                        aria-required="true"
                        defaultValue=""
                        className="flex h-12 w-full rounded-md border border-input bg-background px-3 text-base text-foreground"
                      >
                        <option value="" disabled>
                          Choose one
                        </option>
                        {SITUATION_OPTIONS.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                      {missing === "relationship" && <MissingNote text={MISSING_TEXT.relationship} />}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="testimonial">In your own words</Label>
                    <Textarea
                      id="testimonial"
                      name="testimonial"
                      rows={7}
                      required
                      aria-required="true"
                      maxLength={2000}
                      aria-invalid={missing === "testimonial"}
                      placeholder="What were you trying to figure out, and what helped?"
                    />
                    {missing === "testimonial" && <MissingNote text={MISSING_TEXT.testimonial} />}
                    <p className="text-muted-foreground text-[15px] leading-relaxed">
                      Please don't include addresses, account numbers, or details about others who haven't agreed to be
                      mentioned.
                    </p>
                  </div>

                  <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                    <legend style={{ fontSize: 18, fontWeight: 700, color: "#1c1917", padding: 0, marginBottom: 10 }}>
                      May your words be published on this website?
                    </legend>
                    {(
                      [
                        ["yes", "Yes, my words may be published", "Credited the way you choose below. You can ask for them to be removed at any time."],
                        ["no", "No, this is private feedback", "It will be read, and it will not appear on the site."],
                      ] as const
                    ).map(([value, title, detail]) => (
                      <label
                        key={value}
                        htmlFor={`permission-${value}`}
                        className="text-foreground text-[17px] leading-relaxed cursor-pointer"
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                          padding: "14px 16px",
                          marginBottom: 10,
                          border: `2px solid ${permission === value ? "#0D3A76" : "#8a94a3"}`,
                          borderRadius: 8,
                        }}
                      >
                        <input
                          type="radio"
                          id={`permission-${value}`}
                          name="permission"
                          value={value}
                          checked={permission === value}
                          onChange={() => {
                            setPermission(value);
                            setMissing((m) => (m === "permission" || m === "credit" ? null : m));
                          }}
                          style={{ width: 22, height: 22, flexShrink: 0, marginTop: 3, cursor: "pointer", accentColor: "#0D3A76" }}
                        />
                        <span>
                          <strong style={{ display: "block" }}>{title}</strong>
                          {detail}
                        </span>
                      </label>
                    ))}
                    {missing === "permission" && <MissingNote text={MISSING_TEXT.permission} />}
                  </fieldset>

                  {permission === "yes" && (
                    <div className="space-y-2">
                      <Label htmlFor="credit">How should you be credited?</Label>
                      <Select
                        value={credit}
                        onValueChange={(v) => {
                          setCredit(v);
                          setMissing((m) => (m === "credit" ? null : m));
                        }}
                      >
                        <SelectTrigger id="credit" aria-label="How should you be credited">
                          <SelectValue placeholder="Choose how you'd like to appear" />
                        </SelectTrigger>
                        <SelectContent>
                          {CREDIT_OPTIONS.map((o) => (
                            <SelectItem key={o.value} value={o.value}>
                              {o.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {missing === "credit" && <MissingNote text={MISSING_TEXT.credit} />}
                    </div>
                  )}

                  <div ref={turnstileContainerRef} tabIndex={-1} />

                  {blocked && (
                    <FormEmailFallback
                      what="your story"
                      subject={`My experience with Real Property Planning${permission === "no" ? " [private feedback]" : permission === "yes" ? " [testimonial]" : ""}`}
                      body={() =>
                        [
                          typed("testimonial"),
                          "",
                          `Name: ${typed("name")}`,
                          `City: ${typed("city") || "Not provided"}`,
                          `Situation: ${typed("relationship") || "Not chosen"}`,
                          `May be published: ${permission === "yes" ? "Yes" : permission === "no" ? "No, private feedback" : "Not chosen yet"}`,
                          ...(permission === "yes"
                            ? [`Credit me as: ${CREDIT_OPTIONS.find((o) => o.value === credit)?.label || "Not chosen yet"}`]
                            : []),
                        ].join("\n")
                      }
                    />
                  )}

                  <div role="alert" style={{ paddingBottom: missing && !(missing === "verify" && blocked) ? 18 : 0 }}>{missing && !(missing === "verify" && blocked) && <MissingNote text={MISSING_TEXT[missing]} />}</div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full text-lg font-bold py-7"
                  >
                    {isSubmitting ? "Sending…" : "Send my story"}
                  </Button>

                  <p className="text-muted-foreground text-[15px] text-center leading-relaxed">
                    Prefer email? Write to{" "}
                    <a href="mailto:info@realpropertyplanning.com">info@realpropertyplanning.com</a>.
                  </p>
                </form>
              </div>

              <p className="text-center mt-8">
                <Link to="/testimonials">Read what others have said <RppArrow /></Link>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ShareYourExperience;
