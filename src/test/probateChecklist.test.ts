import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { isProbatePath, PROBATE_CHECKLIST_PDF } from "@/data/checklistPdf";

describe("probate checklist", () => {
  it("the PDF it links to exists", () => {
    expect(existsSync(`public${PROBATE_CHECKLIST_PDF}`)).toBe(true);
  });
  it("is offered on probate and inherited-property pages", () => {
    for (const p of ["/washington-probate-guide", "/selling-an-inherited-home", "/executors", "/wills", "/guides/heirs-disagree-selling-house"]) {
      expect(isProbatePath(p)).toBe(true);
    }
  });
  it("is not offered elsewhere", () => {
    for (const p of ["/", "/afh-club/listings", "/for-probate-attorneys", "/facing-foreclosure/can-i-stop-a-trustees-sale-washington", "/aging-parent"]) {
      expect(isProbatePath(p)).toBe(false);
    }
  });
});
