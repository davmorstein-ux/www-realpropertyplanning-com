import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BackToArticles from "@/components/BackToArticles";
import BackToResources from "@/components/BackToResources";
import DisclaimerSection from "@/components/DisclaimerSection";
import RelatedResourcesSection from "@/components/RelatedResourcesSection";
import HeroBandTitle from "@/components/HeroBandTitle";
import ArticleCover from "@/components/ArticleCover";
import AuthorByline from "@/components/AuthorByline";
import { articleSchema } from "@/lib/schema";
import { Link } from "react-router-dom";

/**
 * Do You Have a Will? (Dec 28, 2026). The owner's article, opening in his own voice.
 * Statutes checked Dec 28, 2026: RCW 11.04.015 (intestacy), 11.12.010/.020 (making a
 * will), 11.12.160 (interested witnesses), 11.12.400-.491 (electronic wills, from
 * Jan 1, 2022), 11.11.020 (nonprobate assets by will), 11.125.100 (POA ends at death),
 * 11.20.010 (duty to deliver a will). The cost range comes from published flat fees
 * ($450 simple will to $3,000+ will-based plan); firms are not named on purpose, since
 * the site lists only professionals the owner has met.
 * Cover photo: iStock 2202636633, licensed by the owner.
 */

const sectionBase = "py-14 md:py-20";
const contentWrap = "container px-6 lg:px-8";
const proseWrap = "max-w-3xl mx-auto";
const h2Class = "font-serif text-2xl md:text-3xl font-semibold text-foreground mt-10 mb-5";
const pClass = "text-muted-foreground text-[17px] md:text-lg leading-[1.8] mb-5 last:mb-0";
const leadClass = "font-serif text-xl md:text-2xl text-foreground/90 leading-[1.6] mb-8 italic";
const hrClass = "my-10 border-t border-border";
const inlineLink = "text-gold font-semibold underline underline-offset-2 hover:text-gold/80 transition-colors";
const ulClass = "list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2";

const TABLE_CSS = `
.rpp-wl-table { width: 100%; border-collapse: collapse; margin: 0 0 20px; font-size: 16px; }
.rpp-wl-table th, .rpp-wl-table td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e4e0da; vertical-align: top; }
.rpp-wl-table th { color: #1c1917; font-weight: 700; background: #faf8f5; }
.rpp-wl-table td { color: #44403c; }
.rpp-wl-table td:first-child { font-weight: 700; color: #1c1917; }
@media (max-width: 640px) {
  .rpp-wl-table, .rpp-wl-table thead, .rpp-wl-table tbody, .rpp-wl-table tr, .rpp-wl-table td { display: block; width: 100%; }
  .rpp-wl-table thead { display: none; }
  .rpp-wl-table tr { border: 1px solid #e4e0da; border-radius: 10px; margin: 0 0 12px; padding: 4px 0; background: #fff; }
  .rpp-wl-table td { border-bottom: 0; padding: 6px 12px; font-size: 15.5px; }
  .rpp-wl-table td[data-label]::before { content: attr(data-label); display: block; font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #78716c; margin-bottom: 2px; }
}
`;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={inlineLink}>{label}</a>
);
const RCW = (cite: string) => `https://app.leg.wa.gov/RCW/default.aspx?cite=${cite}`;
const L = (to: string, label: string) => <Link to={to} className={inlineLink}>{label}</Link>;

const MYTHS: [string, string][] = [
  ["A will avoids probate.", "A will directs how the estate is handled; it does not by itself remove the need for probate."],
  ["A will controls every asset.", "Many assets pass by how they are owned, by contract, by beneficiary designation or through a trust."],
  ["A will lets someone handle my affairs if I can't.", "That takes a financial or health care power of attorney, which works only during your lifetime."],
  ["A will prevents estate taxes.", "Taxes depend on the size of the estate and the law, not on whether there is a will."],
  ["No one can challenge a will.", "A will can still be challenged on grounds the law recognizes."],
  ["A will can give away anything I want.", "You can give away only what you have the legal right to give."],
];

const DOCS: [string, string][] = [
  ["Last will and testament", "Directs who receives estate property after death and nominates a personal representative."],
  ["Revocable living trust", "Holds and manages assets placed in it during life, then manages or distributes them afterward. Assets properly transferred into it can avoid probate."],
  ["Durable financial power of attorney", "Lets a chosen agent handle money matters during your life, including if you become incapacitated."],
  ["Health care power of attorney", "Lets a chosen agent make health care decisions for you when you can't."],
  ["Health care directive (often called a living will)", "Records your wishes about specific medical treatment at the end of life."],
];

const relatedResources = [
  { title: "How to Pass Real Estate to Your Children: Wills, Trusts, and Other Options", href: "/articles/wills-trusts-other-options" },
  { title: "Wills and Real Estate in Washington State", href: "/wills" },
  { title: "Power of Attorney", href: "/power-of-attorney" },
  { title: "Legal Documents to Have in Place", href: "/planning-before-a-crisis/legal-documents" },
  { title: "Can a Will Be Challenged in Washington State?", href: "/guides/contest-will-washington" },
];

const jsonLd = articleSchema({
  headline: "Do You Have a Will? What Families in Washington State Should Know",
  description:
    "What a will does and cannot do in Washington State, what happens without one, what makes a will valid, what it typically costs, and how it differs from a trust or a living will.",
  url: "/articles/do-you-have-a-will",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  about: ["Wills", "Estate planning", "Intestacy", "Probate", "Powers of attorney", "Washington State"],
});

const DoYouHaveAWill = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        ogType="article"
        title="Do You Have a Will? What Families in Washington State Should Know (WA)"
        description="What a will does and cannot do in Washington State, what happens without one, what makes it valid, what it typically costs, and how it differs from a trust or living will."
        jsonLd={jsonLd}
        ogImage="https://realpropertyplanning.com/do-you-have-a-will-cover.webp"
      />
      <style>{TABLE_CSS}</style>
      <Header />
      <main id="main-content">
        <HeroBandTitle as="h1">{"Do You Have a Will?"}</HeroBandTitle>

        <section className={sectionBase + " bg-background"}>
          <div className={contentWrap}>
            <article className={proseWrap}>
              <ArticleCover src="/do-you-have-a-will-cover.webp" alt="Cover art: Do You Have a Will?, an older couple signing papers at their kitchen table" width={930} height={1240} />
              <p className={leadClass}>
                What a will does, what it cannot do, what it costs, and why planning now can make life easier for the people you leave behind.
              </p>

              <h2 className={h2Class}>Leaving more than an inheritance</h2>
              <p className={pClass}>
                Most of us spend years working, buying a home, saving and collecting things that carry meaning. Yet the question of what happens to all of it after we pass away is often put off.
              </p>
              <p className={pClass}>
                As a real estate broker and residential appraiser who works with families through probate and inherited property, I encourage people to think about estate planning long before their family faces hard decisions. A will is not just about who receives your money or your home. It is a chance to give direction to the people you love when they may need it most.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What a will is</h2>
              <p className={pClass}>
                A last will and testament is a legal document that sets out what happens to the property your estate controls after your death. The person who makes it is called the testator. In it you can name who inherits, nominate someone to handle your estate, provide for minor children, and leave gifts to people or organizations.
              </p>
              <p className={pClass}>
                A will takes effect at death. While you are alive and have the legal capacity, you can change or revoke it. You don't have to be wealthy or own a home to benefit from having one.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What a will lets you do</h2>
              <ul className={ulClass}>
                <li><strong>Decide who inherits.</strong> Within the law and the way your property is owned, you choose the people or charities who receive your property, money and belongings.</li>
                <li><strong>Choose who handles your estate.</strong> You nominate a personal representative, often called an executor. The court still has to appoint that person before they can act.</li>
                <li><strong>Provide for minor children.</strong> You can nominate a guardian and leave money in a trust for them instead of outright at a young age. The court makes the final guardianship decision, based on the child's best interests.</li>
                <li><strong>Provide for pets.</strong> An attorney can set up a caregiver and money for a pet's care.</li>
                <li><strong>Reduce uncertainty and conflict.</strong> Clear instructions can head off disagreements over money and belongings, though nothing can guarantee there will never be a dispute.</li>
                <li><strong>Name backups.</strong> Alternate beneficiaries, representatives and guardians matter if your first choices can't serve or die before you.</li>
              </ul>

              <hr className={hrClass} />

              <h2 className={h2Class}>What happens if you die without a will</h2>
              <p className={pClass}>
                Dying without a valid will is called dying intestate. Washington State law then decides who receives any property that doesn't pass some other way, based on which relatives survive and how the property was owned.
              </p>
              <p className={pClass}>
                Washington State is a community property state. Under {ext(RCW("11.04.015"), "RCW 11.04.015")}, when there is no will, a surviving spouse or registered domestic partner receives all of the deceased person's share of the community property. Separate property (generally what each spouse owned before marriage, or inherited or received as a gift) is divided differently:
              </p>
              <ul className={ulClass}>
                <li>If there are children or other descendants, the spouse receives half of the separate property and the descendants share the other half.</li>
                <li>If there are no descendants but a parent, brother or sister survives, the spouse receives three-quarters and those relatives share the rest.</li>
                <li>Only if none of those relatives survive does the spouse receive all of it.</li>
              </ul>
              <p className={pClass}>
                This surprises many people who assume everything goes to the spouse. Unmarried partners, and stepchildren who were never legally adopted, should not assume they inherit at all. The law is a default, not a plan made for your family.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What a will cannot do</h2>
              <p className={pClass}>A will is important, but its reach is limited. Knowing those limits matters as much as having the document.</p>
              <table className="rpp-wl-table">
                <thead><tr><th>Common assumption</th><th>Reality</th></tr></thead>
                <tbody>
                  {MYTHS.map(([a, b]) => (
                    <tr key={a}><td>{a}</td><td data-label="Reality">{b}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className={pClass}>
                <strong>Beneficiary designations and joint ownership.</strong> Life insurance, retirement accounts, payable-on-death accounts, some jointly owned property and assets in a properly funded trust pass outside the will. Washington State lets a will redirect some of these only with specific wording, not a general gift of "my estate" ({ext(RCW("11.11.020"), "RCW 11.11.020")}). Review your beneficiary designations and deeds alongside your will instead of assuming the will overrides them.
              </p>
              <p className={pClass}>
                <strong>Spouses, children and creditors.</strong> A will cannot give away a surviving spouse's own share of property. Washington State law also protects a spouse or child added to the family after the will was signed, and valid debts and certain family protections come before gifts. If you plan to leave someone out or divide things unequally, get legal advice first.
              </p>
              <p className={pClass}>
                For how a will, a trust or a transfer-on-death deed passes a house, see {L("/articles/wills-trusts-other-options", "Wills, Trusts, and Other Options")}.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What makes a will valid in Washington State</h2>
              <p className={pClass}>
                You must be at least 18 and of sound mind ({ext(RCW("11.12.010"), "RCW 11.12.010")}). A standard will must be in writing, signed, and witnessed by at least two competent witnesses as the law requires ({ext(RCW("11.12.020"), "RCW 11.12.020")}).
              </p>
              <p className={pClass}>
                Use witnesses who receive nothing under the will. A gift to a witness doesn't void the will, but unless two other disinterested witnesses also signed, the law presumes the gift may have come from undue influence, and the witness can lose part of it ({ext(RCW("11.12.160"), "RCW 11.12.160")}).
              </p>
              <p className={pClass}>
                A notary's stamp does not replace the witnesses, although an attorney can add a self-proving affidavit that makes the will easier to prove later. Since January 1, 2022, Washington State also recognizes electronic wills that meet their own requirements ({ext(RCW("11.12.440"), "RCW 11.12.440")}). Don't assume an unsigned document, a video or an informal handwritten note is a valid will.
              </p>
              <p className={pClass}>
                If someone's memory is declining, or they may be under pressure from others, an independent estate planning attorney can assess the situation and suggest safeguards.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What a will costs</h2>
              <p className={pClass}>
                The cost depends on your property, your family situation and which documents you need. Published flat fees from Washington State estate planning attorneys, checked December 28, 2026, ran from about $450 for a simple will to $3,000 or more for a full will-based plan. Packages differ: some include a health care directive and financial and health care powers of attorney. Trusts, blended families, business interests or tax questions can raise the price.
              </p>
              <p className={pClass}>
                Ask what the fee includes: the first meeting, drafting, revisions, the signing, and any other documents. A flat fee tells you the cost before you start.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Who should prepare your will</h2>
              <p className={pClass}>
                A Washington State attorney who regularly handles estate planning is a good starting point. An elder law attorney can be especially useful when long-term care, Medicaid, disability or incapacity is involved, and a larger estate may also need a CPA or tax attorney. You choose your own attorney, and you can confirm any lawyer's license with the Washington State Bar Association.
              </p>
              <ul className={ulClass}>
                <li>{ext("https://www.wsba.org/for-the-public/find-legal-help", "Washington State Bar Association: Find Legal Help")}</li>
                <li>{ext("https://www.wsba.org/search", "Washington State Bar Association: Legal Directory")}, to check a lawyer's license</li>
                <li>{ext("https://www.nwjustice.org/what-we-do/seniors/", "Northwest Justice Project: Seniors")}, free legal help, including clinics and forms for wills and powers of attorney, for Washington State residents 60 and older</li>
              </ul>
              <p className={pClass}>
                Faith communities, senior centers, employers and veterans' organizations may know of legitimate low-cost services. Check what is offered and who provides it.
              </p>
              <p className={pClass}>
                <strong>Can I write my own will or use an online service?</strong> You can, as long as it meets Washington State's requirements. The hard part is usually not the writing, but spotting what a form can miss: community property, beneficiary designations, children from an earlier marriage, property in another state, or a beneficiary who receives needs-based benefits. A notary or an online document service is not giving legal advice. If you use one, find out whether a Washington State attorney reviews the plan and whether signing and storage instructions are included.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>A will, a living trust and a living will are different</h2>
              <table className="rpp-wl-table">
                <thead><tr><th>Document</th><th>What it does</th></tr></thead>
                <tbody>
                  {DOCS.map(([a, b]) => (
                    <tr key={a}><td>{a}</td><td data-label="What it does">{b}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className={pClass}>
                A revocable trust does not avoid probate for property that was never moved into it, and it does not by itself protect assets from creditors, long-term care costs or estate taxes. A power of attorney ends at death ({ext(RCW("11.125.100"), "RCW 11.125.100")}); after that, only the court-appointed personal representative or the trustee can act. More on these documents: {L("/power-of-attorney", "power of attorney")} and {L("/planning-before-a-crisis/legal-documents", "legal documents to have in place")}.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>If you own a home, look closely at the title</h2>
              <p className={pClass}>
                Your home may be a large part of your estate. Before writing instructions about it, find out how you actually hold title. Is it in your name alone, community property with a spouse, held in a trust? Is there a survivorship arrangement or a transfer-on-death deed? These details affect whether the home goes through probate and who can sell it after your death.
              </p>
              <p className={pClass}>
                Think about the practical side too. If one child wants to keep the house and another needs their share in cash, how will that work? Who pays the mortgage, utilities, insurance and upkeep while the estate is settled? Is there enough cash for debts, taxes or a buyout? Talk these through with your attorney before signing. A reliable value for the home helps you judge whether a planned division is realistic. See also {L("/wills", "wills and real estate")} and {L("/washington-probate-guide/house-in-a-trust", "a house held in a trust")}.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>When to review your will</h2>
              <p className={pClass}>Look at it every three to five years, and after any major change:</p>
              <ul className={ulClass}>
                <li>Marriage, divorce or remarriage.</li>
                <li>The birth or adoption of a child or grandchild.</li>
                <li>The death or incapacity of a beneficiary or your personal representative.</li>
                <li>Buying or selling significant property.</li>
                <li>Retiring or moving to another state.</li>
                <li>Changes in your finances, relationships or the law.</li>
              </ul>
              <p className={pClass}>
                Keep the signed original somewhere secure but reachable, and tell your personal representative where it is. Keep account numbers and passwords in a separate secure record, not in the will, which can become public once it is filed with the court. After a death, whoever holds the original will has a legal duty to deliver it ({ext(RCW("11.20.010"), "RCW 11.20.010")}).
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Before you meet with an attorney</h2>
              <p className={pClass}>
                Gather a list of what you own and owe, deeds, any existing trusts, insurance policies and beneficiary designations. Think about who you want to provide for, who you trust to handle your estate, who would be your backup, and what worries you want the attorney to address. You don't need all the answers. Part of the attorney's job is helping you find the questions that matter.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>A final thought</h2>
              <p className={pClass}>
                We can't know when our families will need the plans we've made. But we can decide whether they will have clear instructions to follow, or be left to make those decisions on their own. A will may be one of the most meaningful documents you ever prepare for the people you love. It isn't about dwelling on death; it's about giving those who remain a little more clarity, direction and peace of mind.
              </p>

              <hr className={hrClass} />

              <p className={pClass + " text-[15px] md:text-base italic"}>
                This page is general information about Washington State law, not legal or tax advice. Talk with a licensed Washington State estate planning attorney about your own situation. Last reviewed December 2026.
              </p>
            </article>
          </div>
        </section>

        <AuthorByline context="estate" />
        <BackToArticles />
        <RelatedResourcesSection resources={relatedResources} />
        <DisclaimerSection />
      </main>
      <BackToResources />
      <Footer />
    </div>
  );
};

export default DoYouHaveAWill;
