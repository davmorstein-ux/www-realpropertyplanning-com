import { supabase } from "@/integrations/supabase/client";

/* One way to send every form (Jan 2, 2027). The mail goes through the site's own Cloudflare
   Worker (worker/formMail.js). Until the Worker has its two secrets it answers 503, before using
   the visitor's one-time verification, and the message goes through the old Supabase function
   instead. Also used when the address does not exist (local dev server). Delete the fallback once
   the Worker has been sending for a while. */
export async function sendForm(body: Record<string, unknown>): Promise<void> {
  const res = await fetch("/api/send-message", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (res.status === 503 || res.status === 404 || res.status === 405) {
    const { data, error } = await supabase.functions.invoke("send-contact-email", { body });
    if (error || data?.error) throw new Error(data?.error || "Failed to send");
    return;
  }
  const data = (await res.json().catch(() => null)) as { success?: boolean; error?: string } | null;
  if (!res.ok || !data?.success) throw new Error(data?.error || "Failed to send");
}
