import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BackToArticles from "@/components/BackToArticles";
import DisclaimerSection from "@/components/DisclaimerSection";
import { articleSchema } from "@/lib/schema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import HeroBandTitle from "@/components/HeroBandTitle";
import ArticleAudioPlayer from "@/components/ArticleAudioPlayer";
import audioAsset from "@/assets/how-to-pass-real-estate-to-your-children.mp3";
import ArticleCover from "@/components/ArticleCover";
import { HUB_FOUNDER_NAME } from "@/data/featuredProfessionals";

const relatedResources = [
  { label: "Probate & Estate Sales", href: "/probate-estate-sales" },
  { label: "Executors, POAs & Trustees", href: "/executors" },
  { label: "Probate & Estate Glossary", href: "/probate-glossary" },
  { label: "Why Valuation Matters", href: "/why-valuation-matters" },
  { label: "Elder Law Attorneys", href: "/for-elder-law-attorneys" },
];

const jsonLd = articleSchema({
  headline: "How to Pass Real Estate to Your Children: Wills, Trusts, and Other Options",
  description:
    "A plain-language guide to the most common ways Washington homeowners transfer real estate to the next generation — and the tradeoffs each method carries.",
  url: "/articles/wills-trusts-other-options",
  datePublished: "2026-06-06",
  dateModified: "2026-12-30",
  about: ["Estate planning", "Wills", "Trusts", "Transfer on death deed", "Inherited property", "Washington State"],
});

/* On phones the three prose columns do not fit, so each method becomes a short
   stacked block with its column names as labels (Dec 30, 2026). */
const COMPARE_CSS = `
@media (max-width: 767px) {
  main table.wto-compare, main table.wto-compare tbody, main table.wto-compare tr,
  main table.wto-compare tbody th, main table.wto-compare td { display: block !important; width: 100% !important; }
  main table.wto-compare thead { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  main table.wto-compare tr { padding: 14px 0; }
  main table.wto-compare tbody th { font-size: 20px !important; font-weight: 700 !important; color: #1B3A6B !important; padding: 0 0 6px !important; }
  main table.wto-compare td { padding: 4px 0 8px !important; }
  main table.wto-compare td::before { content: attr(data-label); display: block; font-weight: 700; }
}`;

const WillsTrustsOtherOptions = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        ogType="article"
        title="How to Pass Real Estate to Your Children: Wills, Trusts, and Other Options | Real Property Planning"
        description="A plain-language guide to the most common ways Washington homeowners transfer real estate to the next generation — and the tradeoffs each method carries."
        jsonLd={jsonLd}
      />
      <BreadcrumbSchema
        items={[
          { name: "Articles", url: "/articles" },
          { name: "Wills, Trusts, and Other Options", url: "/articles/wills-trusts-other-options" },
        ]}
      />
      <Header />
      <main id="main-content">
        <HeroBandTitle as="h1">{"Wills, Trusts & Other Options"}</HeroBandTitle>

        {/* Article body */}
        <section style={{ backgroundColor: "hsl(40 20% 98%)", padding: "48px 24px 64px" }}>
          <div style={{ maxWidth: 760, margin: "0 auto" }}>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#1B3A6B", marginBottom: 12 }}>
              Estate Planning · Washington State
            </p>

            {/* One H1 per page (the hero band); this subtitle is a level-2 heading. */}
            <div role="heading" aria-level={2} style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, lineHeight: 1.15, color: "hsl(220 40% 12%)", marginBottom: 8 }}>
              How to Pass Real Estate to Your Children:
            </div>
            <h2 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(22px, 4vw, 34px)", fontWeight: 700, lineHeight: 1.2, color: "#1B3A6B", marginBottom: 28 }}>
              Wills, Trusts, and Other Options
            </h2>

            <div className="mb-6"><ArticleAudioPlayer audioSrc={audioAsset} /></div>
            <ArticleCover src="/Wills_Trusts_Other_Options.webp" alt="Cover art: Wills, Trusts & Other Options" width={1086} height={1448} />
            <p className="text-lg font-semibold text-[#1B3A6B] mb-6">By {HUB_FOUNDER_NAME}, REALTOR® and Founder of Real Property Planning</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Over the years, I have encountered some very difficult situations involving family members who inherited real estate.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>One situation involved a brother and sister who had not gotten along for years. Neither trusted the other, and communication between them was extremely difficult.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Their parents' property was going through probate. The sister had hired an attorney whom I happened to know personally, while I was representing the brother in the real estate matter.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>The brother insisted that his interest in the property be reflected on the title during the probate process. After some rather intense conversations, arrangements were made to address his request.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Unfortunately, before the entire transfer process had been completed, the brother passed away.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Fortunately, he had prepared a will naming a friend as the intended recipient of his property interest. His unexpected death nevertheless added another complication to an already difficult situation.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>I am also familiar with a situation involving two sisters who were the beneficiaries of their parents' property. Their disagreements resulted in each sister hiring her own attorney. By the time everything was resolved, as I understand it, virtually all the money they would have inherited had been consumed by legal fees.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>I doubt either of these situations reflected what their parents had envisioned when deciding to leave their property to their children.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>Having a Conversation With Your Children</h3>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>As uncomfortable as the conversation may be, I believe parents should discuss their wishes with their children while they are still alive and able to do so.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>This gives the children an opportunity to hear directly from their parents what they would like to happen to their home and other assets.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>It also gives everyone an opportunity to ask questions.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Parents may discover that their children have very different ideas about what should happen to the family home.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>One child may want to keep the property because of its sentimental value. Another may need the money from its sale. A third may have no interest in taking on the responsibilities associated with owning real estate.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>These differences become even more complicated when dealing with large or blended families.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>A family discussion will not necessarily eliminate every potential disagreement, but it may help parents identify issues they had never considered before preparing their estate plans.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Ultimately, the decisions belong to the parents. Their children should respect those decisions, even if they do not entirely agree with them.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>Leaving Real Estate Through a Will</h3>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>A will is one of the most familiar ways to identify who should inherit your property.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>It allows you to specify your beneficiaries, nominate a personal representative to administer your estate and provide instructions regarding the distribution of your assets.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Many people assume that having a will is all they need to ensure their property will be transferred smoothly to their children.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Unfortunately, that is not always the case.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>When real estate is transferred through a will, probate is generally necessary to establish the rights of those named in the will and administer the estate.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Even when the parents' wishes are clearly documented, disagreements among beneficiaries may arise.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>There may also be unresolved ownership questions, outstanding liens or other issues affecting the title to the property.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Under Washington law (<a href="https://app.leg.wa.gov/rcw/default.aspx?cite=11.04.250" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">RCW 11.04.250</a>), real estate interests pass to heirs or devisees at death, subject to applicable estate obligations and the requirements governing probate. Establishing who has the authority to transfer the property and providing acceptable evidence of ownership may still require additional work.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>For many families, a properly prepared will is an appropriate solution. For others, particularly those with more complicated family circumstances, additional estate planning may be worthwhile.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>Transferring Real Estate Through a Living Trust</h3>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>From what I have experienced professionally, the administration and distribution of property held in a properly established living trust can often proceed more smoothly than property passing through probate.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>A revocable living trust allows the owners to establish instructions for the management and eventual distribution of their property.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Depending on how the trust is structured, it can address:</p>

            <ul className="list-disc pl-6 space-y-2" style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>
              <li>Who will manage the property if the owners become incapacitated.</li>
              <li>Who will inherit the property.</li>
              <li>Whether the property should be sold or retained.</li>
              <li>Who may occupy the property and under what circumstances.</li>
              <li>How expenses associated with the property should be handled.</li>
              <li>When and how the beneficiaries will receive their inheritance.</li>
              <li>What happens if a beneficiary passes away before receiving their inheritance.</li>
            </ul>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>For families with multiple children or complicated family relationships, these additional instructions can be particularly valuable.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>However, simply establishing a trust does not necessarily mean the family home is protected from probate.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>The attorney preparing the trust should confirm that the property has been properly placed into the trust and that its title reflects the intended ownership arrangement.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>A trust also does not guarantee that beneficiaries will never disagree or that legal expenses will be eliminated.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>It is important to understand that an ordinary revocable living trust does not automatically protect assets from creditors, eliminate estate taxes or establish Medicaid eligibility.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>What About Giving Your Home to Your Children While You Are Still Alive?</h3>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Some parents transfer their homes to their children during their lifetime, believing this will simplify matters after they pass away.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>I have encountered situations where, in retrospect, a living trust might have been a more suitable arrangement.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Before transferring ownership of a home, parents should consider how that decision might affect their own financial security and independence.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>What happens if the parent needs to sell the home later to pay for assisted living or other long-term care expenses?</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>What happens if one of the children experiences financial difficulties, files for bankruptcy, goes through a divorce or passes away?</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Once ownership has been transferred, the parent may no longer have the same ability to make decisions concerning the property.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>There are also potential tax consequences.</p>

            <h4 className="text-xl font-bold text-[#1B3A6B] mt-8 mb-3">The Importance of Understanding Cost Basis</h4>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>For federal income tax purposes, property received as a lifetime gift generally retains the donor's adjusted cost basis when calculating a subsequent gain.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Inherited property, on the other hand, generally receives a basis based on its fair market value at the owner's death, subject to certain exceptions.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Consider the following simplified hypothetical example:</p>

            <div className="overflow-x-auto mb-6" role="region" aria-label="Comparison table" tabIndex={0}>
              <table className="w-full border-collapse text-left text-base leading-relaxed text-foreground">
                <thead className="bg-[#1B3A6B] text-white"><tr><th scope="col" className="px-1.5 py-3 md:p-3 align-top">Item</th><th scope="col" className="px-1.5 py-3 md:p-3 align-top">Lifetime Gift</th><th scope="col" className="px-1.5 py-3 md:p-3 align-top">Inherited Property</th></tr></thead>
                <tbody>
                  <tr className="border-b border-slate-300"><th scope="row" className="px-1.5 py-3 md:p-3 align-top font-semibold">Parent's adjusted cost basis</th><td className="px-1.5 py-3 md:p-3 align-top">$200,000</td><td className="px-1.5 py-3 md:p-3 align-top">$200,000</td></tr>
                  <tr className="border-b border-slate-300"><th scope="row" className="px-1.5 py-3 md:p-3 align-top font-semibold">Property value at transfer or death</th><td className="px-1.5 py-3 md:p-3 align-top">$800,000</td><td className="px-1.5 py-3 md:p-3 align-top">$800,000</td></tr>
                  <tr className="border-b border-slate-300"><th scope="row" className="px-1.5 py-3 md:p-3 align-top font-semibold">Subsequent selling price</th><td className="px-1.5 py-3 md:p-3 align-top">$850,000</td><td className="px-1.5 py-3 md:p-3 align-top">$850,000</td></tr>
                  <tr className="border-b border-slate-300"><th scope="row" className="px-1.5 py-3 md:p-3 align-top font-semibold">Illustrative gain</th><td className="px-1.5 py-3 md:p-3 align-top">$650,000</td><td className="px-1.5 py-3 md:p-3 align-top">$50,000</td></tr>
                </tbody>
              </table>
            </div>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>This represents a $600,000 difference in potential taxable gain.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>It does not mean the children would owe $600,000 in taxes. Actual taxable gains and tax liabilities depend on the circumstances, including applicable adjustments, deductions and exclusions.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Before gifting real estate, discuss the potential consequences with an estate planning attorney and a qualified tax professional.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}><em>Source: <a href="https://www.irs.gov/publications/p551" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Internal Revenue Service, Publication 551: Basis of Assets</a>.</em></p>

            <h4 className="text-xl font-bold text-[#1B3A6B] mt-8 mb-3">Medicaid Considerations</h4>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Washington reviews certain asset transfers made within a 60-month period when determining eligibility for Medicaid-funded long-term care.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Giving away your home for less than its fair market value can potentially result in a period of ineligibility for long-term care benefits. Exceptions exist, depending on the circumstances.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>This is another reason to obtain qualified legal advice before transferring ownership of your home.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}><em>Source: <a href="https://app.leg.wa.gov/wac/default.aspx?cite=182-513-1363" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Washington Administrative Code 182-513-1363</a>.</em></p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>Transfer on Death Deeds</h3>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Washington homeowners have another option known as a transfer on death deed, or TOD deed.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>A properly executed and recorded transfer on death deed allows the owner to designate one or more beneficiaries who will receive the property upon the owner's death, generally without probate for that particular asset.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>During the owner's lifetime, the designated beneficiaries do not acquire ownership interests simply because they are named in the deed. The owner can continue to use, sell or mortgage the property.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Under <a href="https://app.leg.wa.gov/rcw/default.aspx?cite=64.80&amp;full=true" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Washington law</a>, the deed must be recorded with the appropriate county auditor before the owner's death.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>For homeowners with straightforward estate planning objectives, this may be an alternative worth discussing with an attorney.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>However, a transfer on death deed does not provide the broader management and distribution instructions that a trust can provide.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>It also does not eliminate existing mortgages, liens, potential creditor claims or applicable Medicaid estate recovery obligations.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>If several children are named as beneficiaries, they could still find themselves jointly owning a property without having agreed on what to do with it.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>Adding Your Children to the Title</h3>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Some homeowners believe adding their children's names to the property title is a simple way of avoiding probate.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Depending on how ownership is established, this may have significant unintended consequences.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Joint ownership can affect:</p>

            <ul className="list-disc pl-6 space-y-2" style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>
              <li>The owner's ability to independently sell or refinance the property.</li>
              <li>Exposure to another owner's financial problems or creditors.</li>
              <li>The distribution of ownership upon someone's death.</li>
              <li>Federal gift and capital gains tax considerations.</li>
              <li>Eligibility for Medicaid-funded long-term care.</li>
            </ul>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Washington recognizes joint tenancy with right of survivorship under <a href="https://app.leg.wa.gov/rcw/default.aspx?cite=64.28.010" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">RCW 64.28.010</a>.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>However, not all forms of joint ownership include survivorship rights. The precise wording of the deed and how title is held matter considerably.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>There are also community property agreements available to married couples and registered domestic partners in Washington under <a href="https://app.leg.wa.gov/rcw/default.aspx?cite=26.16.120" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">RCW 26.16.120</a>.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Before adding someone's name to a deed, make sure you fully understand what rights you are giving that person.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>What Happens When One Child Wants to Keep the Home?</h3>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Parents frequently leave a home to their children in equal shares, assuming this is the fairest arrangement.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>But what happens when those children have different financial circumstances or different objectives?</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Consider three siblings who inherit a home valued at $900,000.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>One wants to continue living in the home, while the other two would prefer to sell it and receive their inheritance.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Assuming equal shares, no outstanding debts and no transaction expenses, each sibling's interest would represent $300,000.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Does the sibling who wants to keep the home have the financial ability to purchase the interests of the other two?</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>If not, what arrangements could be made?</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>These are the types of questions I believe parents should discuss with their children and estate planning attorney before establishing how the property will be distributed.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Other considerations include:</p>

            <ul className="list-disc pl-6 space-y-2" style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>
              <li>How will the property be valued if one child wants to purchase it?</li>
              <li>Who will pay property taxes, insurance and maintenance expenses?</li>
              <li>Should a beneficiary who occupies the home pay rent?</li>
              <li>How long should someone be permitted to remain in the home?</li>
              <li>Who will have the authority to arrange its sale?</li>
              <li>What happens if the beneficiaries cannot agree?</li>
            </ul>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Depending on family circumstances, appointing an independent person or professional fiduciary to administer the estate or trust may also be worth considering.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>The Financial Cost of Family Disputes</h3>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>The situation involving the two sisters whose inheritance was consumed by legal fees is something I have not forgotten.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>When family members become involved in prolonged disputes, the property itself may sit vacant or remain unsold for an extended period.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Meanwhile, expenses can continue to accumulate:</p>

            <ul className="list-disc pl-6 space-y-2" style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>
              <li>Property taxes</li>
              <li>Insurance</li>
              <li>Utilities</li>
              <li>Mortgage payments</li>
              <li>Maintenance and repairs</li>
              <li>Attorney fees</li>
              <li>Other estate administration expenses</li>
            </ul>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>The financial consequences can be substantial, particularly when several family members retain separate attorneys.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Families facing disagreements should ask their attorneys whether mediation or another negotiated resolution is appropriate before committing substantial resources to litigation.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Washington's Trust and Estate Dispute Resolution Act (<a href="https://app.leg.wa.gov/rcw/default.aspx?cite=11.96A&amp;full=true" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Chapter 11.96A RCW</a>) provides various mechanisms for resolving estate and trust disputes, including mediation and negotiated agreements.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Sometimes legal intervention is necessary, particularly when someone's rights or financial interests are at risk. However, families should understand the potential financial cost of prolonged litigation.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>Comparing Your Options</h3>

            <style>{COMPARE_CSS}</style>
            <div className="overflow-x-auto mb-6" role="region" aria-label="Comparison table" tabIndex={0}>
              <table className="wto-compare w-full border-collapse text-left text-base leading-relaxed text-foreground">
                <thead className="bg-[#1B3A6B] text-white"><tr><th scope="col" className="px-1.5 py-3 md:p-3 align-top">Transfer Method</th><th scope="col" className="px-1.5 py-3 md:p-3 align-top">Potential Advantages</th><th scope="col" className="px-1.5 py-3 md:p-3 align-top">Important Considerations</th></tr></thead>
                <tbody>
                  <tr className="border-b border-slate-300"><th scope="row" className="px-1.5 py-3 md:p-3 align-top font-semibold">Will</th><td data-label="Potential advantages" className="px-1.5 py-3 md:p-3 align-top">Familiar way to document inheritance wishes</td><td data-label="Important considerations" className="px-1.5 py-3 md:p-3 align-top">Generally requires probate for property passing under the will</td></tr>
                  <tr className="border-b border-slate-300"><th scope="row" className="px-1.5 py-3 md:p-3 align-top font-semibold">Revocable Living Trust</th><td data-label="Potential advantages" className="px-1.5 py-3 md:p-3 align-top">Can provide continuity of management and avoid probate for properly held assets</td><td data-label="Important considerations" className="px-1.5 py-3 md:p-3 align-top">Requires appropriate setup, funding and administration</td></tr>
                  <tr className="border-b border-slate-300"><th scope="row" className="px-1.5 py-3 md:p-3 align-top font-semibold">Transfer on Death Deed</th><td data-label="Potential advantages" className="px-1.5 py-3 md:p-3 align-top">Can transfer real estate outside probate while retaining ownership during life</td><td data-label="Important considerations" className="px-1.5 py-3 md:p-3 align-top">Limited ability to address complex family or property management issues</td></tr>
                  <tr className="border-b border-slate-300"><th scope="row" className="px-1.5 py-3 md:p-3 align-top font-semibold">Lifetime Gift</th><td data-label="Potential advantages" className="px-1.5 py-3 md:p-3 align-top">Transfers ownership during the parent's lifetime</td><td data-label="Important considerations" className="px-1.5 py-3 md:p-3 align-top">Potential loss of control, tax consequences and Medicaid implications</td></tr>
                  <tr className="border-b border-slate-300"><th scope="row" className="px-1.5 py-3 md:p-3 align-top font-semibold">Joint Ownership</th><td data-label="Potential advantages" className="px-1.5 py-3 md:p-3 align-top">May provide survivorship rights if properly structured</td><td data-label="Important considerations" className="px-1.5 py-3 md:p-3 align-top">Changes ownership rights and may expose the property to another owner's financial circumstances</td></tr>
                </tbody>
              </table>
            </div>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>No single method is appropriate for every family.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>An experienced estate planning attorney can help determine which arrangement is best suited to your property, financial circumstances, family relationships and personal wishes.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>Do Not Forget Your Own Financial Needs</h3>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Before deciding how your children will inherit your home, give considerable thought to your own future needs.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Many seniors rely on the proceeds from selling their homes to supplement their Social Security income and pay for senior housing or long-term care.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>You may need that home equity during your lifetime.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Before making decisions that could restrict your access to it, I encourage you to explore what your future housing and care expenses might be.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>The free <a href="/cost-of-care-calculator" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Cost of Care Calculators</a> on Real Property Planning can help you estimate those expenses and prepare accordingly.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>There is also a detailed article on <a href="/articles/senior-housing-costs" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Senior Housing Costs</a>.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>My Advice to Parents</h3>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Have the conversation with your children.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>I know that discussing death, money and inheritance can be uncomfortable. Some parents are concerned about offending their children, creating resentment or disclosing too much about their financial circumstances.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>I understand those concerns.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>However, I have seen firsthand what can happen when family members cannot agree on how to handle inherited real estate.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>You do not necessarily need to disclose the value of every asset you own. But discussing your intentions, explaining why you have made certain decisions and letting your children ask questions may help prevent misunderstandings later.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>Make sure the arrangements you discuss are also properly documented by your estate planning attorney. A family conversation does not replace legally prepared documents.</p>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>I believe most parents would much rather see the assets they spent a lifetime accumulating benefit their children than see a substantial portion of those assets consumed by litigation.</p>

            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: "clamp(20px, 3.5vw, 26px)", fontWeight: 700, color: "hsl(220 40% 12%)", marginTop: 48, marginBottom: 12 }}>Additional Resources</h3>

            <ul className="list-disc pl-6 space-y-2" style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}>
              <li><a href="/probate-estate-sales" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Probate &amp; Estate Sales</a></li>
              <li><a href="/washington-probate-guide" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Washington Probate Guide</a></li>
              <li><a href="/executors" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Executors, Powers of Attorney &amp; Trustees</a></li>
              <li><a href="/probate-glossary" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Probate &amp; Estate Glossary</a></li>
              <li><a href="/why-valuation-matters" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Why Valuation Matters</a></li>
              <li><a href="https://app.leg.wa.gov/rcw/default.aspx?cite=11.96A&amp;full=true" className="font-semibold underline underline-offset-2 text-[#1B3A6B]">Washington Estate and Trust Dispute Resolution Act</a></li>
            </ul>

            <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 18, lineHeight: 1.8, color: "hsl(220 25% 22%)", marginBottom: 16 }}><em>This article is intended for educational purposes. Individual estate planning, legal and tax matters should be reviewed with appropriately qualified professionals.</em></p>

          </div>
        </section>

        {/* Related Resources */}
        <section style={{ backgroundColor: "hsl(40 30% 96%)", padding: "40px 24px" }}>
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <h3 style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', serif", fontSize: 22, fontWeight: 700, color: "hsl(220 40% 12%)", marginBottom: 16 }}>
              Related Resources
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {relatedResources.map((r) => (
                <li key={r.href}>
                  <a
                    href={r.href}
                    style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 17, fontWeight: 600, color: "#1B3A6B", textDecoration: "underline", textUnderlineOffset: 3 }}
                  >
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <BackToArticles />
        <DisclaimerSection />
      </main>
      <Footer />
    </div>
  );
};

export default WillsTrustsOtherOptions;
