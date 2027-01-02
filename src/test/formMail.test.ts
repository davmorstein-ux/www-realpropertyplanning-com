import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleFormMail } from "../../worker/formMail.js";

const URL_ = "https://realpropertyplanning.com/api/send-message";
const keys = { RESEND_API_KEY: "r", TURNSTILE_SECRET_KEY: "t" };
const base = { name: "Pat", email: "pat@example.com", message: "Hello <b>there</b>", turnstile_token: "tok", form_loaded_at: "1000" };
type Mail = { to: string[]; subject: string; html: string; reply_to: string };
let mails: Mail[];
let verified: boolean;
let refuse: (n: number) => boolean;

beforeEach(() => {
  mails = []; verified = true; refuse = () => false;
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("fetch", async (u: string, o: { body: string }) => {
    if (u.includes("siteverify")) return new Response(JSON.stringify({ success: verified }));
    mails.push(JSON.parse(o.body));
    return refuse(mails.length) ? new Response("no", { status: 422 }) : new Response(JSON.stringify({ id: "1" }));
  });
});
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

const post = async (body: object, env: object = keys, headers: Record<string, string> = {}) => {
  const waits: Promise<unknown>[] = [];
  const res: Response = await handleFormMail(new Request(URL_, { method: "POST", body: JSON.stringify(body), headers }), env, { waitUntil: (p: Promise<unknown>) => waits.push(p) });
  await Promise.all(waits);
  return res;
};

describe("form mail (Cloudflare Worker)", () => {
  it("a testimonial goes to both inboxes and the sender is thanked without their own words", async () => {
    const res = await post({ ...base, source_page: "/share-your-experience", role: "testimonial", reason: "testimonial" });
    expect(res.status).toBe(200);
    expect(mails[0].to).toEqual(["info@realpropertyplanning.com", "dave.stein@exprealty.com"]);
    expect(mails[0].subject).toBe("New testimonial from Pat");
    expect(mails[0].html).toContain("&lt;b&gt;there");
    expect(mails[1].to).toEqual(["pat@example.com"]);
    expect(mails[1].html).not.toMatch(/there<|Pat|Hello/);
  });
  it("routes contact reasons like the form says", async () => {
    await post({ ...base, source_page: "/contact", reason: "appraisal" });
    await post({ ...base, source_page: "/contact", reason: "made-up" });
    expect(mails[0].to).toEqual(["david@realpropertyplanning.com"]);
    expect(mails[2].to).toEqual(["info@realpropertyplanning.com"]);
  });
  it("never drops a message because the hidden field was filled; it marks it and sends no thank-you", async () => {
    const res = await post({ ...base, company_website: "autofilled" });
    expect(res.status).toBe(200);
    expect(mails).toHaveLength(1);
    expect(mails[0].subject).toMatch(/^\[possible spam\]/);
  });
  it("says so when a message could not be sent, and still succeeds if only the thank-you fails", async () => {
    refuse = () => true;
    expect((await post(base)).status).toBe(502);
    mails = []; refuse = (n) => n === 2;
    expect((await post(base)).status).toBe(200);
  });
  it("answers 503 before touching the token while the secrets are missing", async () => {
    expect((await post(base, {})).status).toBe(503);
    expect(mails).toHaveLength(0);
  });
  it("refuses failed checks, other sites and several addresses", async () => {
    verified = false;
    expect((await post(base)).status).toBe(400);
    verified = true;
    expect((await post(base, keys, { origin: "https://evil.example" })).status).toBe(403);
    expect((await post({ ...base, email: "a@x.com,b@y.com" })).status).toBe(400);
    expect(mails).toHaveLength(0);
  });
});
