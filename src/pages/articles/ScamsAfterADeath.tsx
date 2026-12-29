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
 * Scams That Target Families After a Death (Dec 28, 2026). Opens with the owner's own
 * story (a friend at his gym got a fake "bank" call after his father died), in the
 * owner's first-person voice, the one place the site speaks as "I" (his personal intro).
 * Facts link to the CFPB, FTC, RCW, NAR, Experian and DSHS pages they come from.
 * Cover photo: iStock 2275635108, licensed by the owner.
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
const olClass = "list-decimal pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2";
const answerClass = "text-foreground text-[17px] md:text-lg leading-[1.8] mb-5 bg-[#faf8f5] border-l-4 border-[#0D3A76] px-4 py-3 rounded-r";

const TABLE_CSS = `
.rpp-sc-table { width: 100%; border-collapse: collapse; margin: 0 0 20px; font-size: 16px; }
.rpp-sc-table th, .rpp-sc-table td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e4e0da; vertical-align: top; }
.rpp-sc-table th { color: #1c1917; font-weight: 700; background: #faf8f5; }
.rpp-sc-table td { color: #44403c; }
.rpp-sc-table td:first-child { font-weight: 700; color: #1c1917; }
.rpp-sc-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
@media (max-width: 640px) {
  .rpp-sc-table, .rpp-sc-table thead, .rpp-sc-table tbody, .rpp-sc-table tr, .rpp-sc-table td { display: block; width: 100%; }
  .rpp-sc-table thead { display: none; }
  .rpp-sc-table tr { border: 1px solid #e4e0da; border-radius: 10px; margin: 0 0 12px; padding: 4px 0; background: #fff; }
  .rpp-sc-table td { border-bottom: 0; padding: 6px 12px; font-size: 15.5px; }
  .rpp-sc-table td[data-label]::before { content: attr(data-label); display: block; font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #78716c; margin-bottom: 2px; }
}
`;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={inlineLink}>{label}</a>
);

const CFPB_OBIT = "https://www.consumerfinance.gov/ask-cfpb/is-it-a-scam-if-a-debt-collector-calls-me-after-seeing-my-relatives-obituary-en-1483/";
const CFPB_DEBTS = "https://www.consumerfinance.gov/consumer-tools/educator-tool/resources-for-older-adults/financial-security-as-you-age/when-a-loved-one-dies-and-debt-collectors-come-calling/";

const SCAMS: { name: string; sounds: string; truth: React.ReactNode }[] = [
  {
    name: "Fake debt collector",
    sounds: "\u201cYour father owed $4,800. It has to be settled this week.\u201d",
    truth: <>In general, {ext(CFPB_DEBTS, "no one has to pay someone else's debt after they die")} unless it was a shared debt or state law requires it. Ask for the details in writing.</>,
  },
  {
    name: "Fake bank or fraud department",
    sounds: "\u201cYour mother's account is frozen. Read me the code we just texted you.\u201d",
    truth: <>A bank does not call to ask for a code, a password or a PIN. Call the number on the statement or the back of the card.</>,
  },
  {
    name: "Fake government agency",
    sounds: "\u201cSocial Security overpaid her. Pay today or face penalties.\u201d",
    truth: <>Pressure to pay by gift card, wire, cryptocurrency or a payment app is a sign of a scam.</>,
  },
  {
    name: "Fake insurance or unclaimed money",
    sounds: "\u201cA policy is waiting for you. Pay a small fee to release it.\u201d",
    truth: <>Paying a fee to collect money that is owed to you is a warning sign. Call the insurer at a number you look up yourself.</>,
  },
  {
    name: "Unpaid funeral bill",
    sounds: "\u201cThere is a balance on the service. Pay now to avoid collections.\u201d",
    truth: <>Call the funeral home at its own number before paying anything.</>,
  },
  {
    name: "Family emergency with a cloned voice",
    sounds: "\u201cGrandma, it's me. I'm in trouble and need money. Don't tell Mom.\u201d",
    truth: <>The FTC says {ext("https://consumer.ftc.gov/scams/family-emergency-scams", "don't trust the voice")}: a scammer can copy it from a short clip. Hang up and call the person back.</>,
  },
  {
    name: "Wire fraud on the house sale",
    sounds: "\u201cChange of plans: wire the closing funds to this new account.\u201d",
    truth: <>Wiring instructions rarely change. Confirm any change by phone at a number you already have.</>,
  },
  {
    name: "Cash offer for the house",
    sounds: "\u201cSorry for your loss. We'll buy the house as-is and close in 7 days.\u201d",
    truth: <>Not always a scam, but often far below market value. See <Link to="/guides/sell-inherited-house-broker-wholesaler-flipper" className={inlineLink}>broker, wholesaler or flipper</Link>.</>,
  },
];

const relatedResources = [
  { title: "First Steps After a Death", href: "/estate-probate-inherited-property/first-steps" },
  { title: "Who Pays a Parent's Debts After They Die?", href: "/guides/debts-after-death-washington" },
  { title: "Executor: The First 30 Days", href: "/executor-responsibilities-first-steps/first-30-days" },
  { title: "Selling an Inherited House: Broker, Wholesaler or Flipper", href: "/guides/sell-inherited-house-broker-wholesaler-flipper" },
  { title: "Avoiding Foreclosure Scams", href: "/facing-foreclosure/avoiding-scams" },
];

const jsonLd = articleSchema({
  headline: "Scams That Target Families After a Death",
  description:
    "How scammers find grieving families, the most common scams after a death, warning signs, what to do if money or information already went out, and where to report in Washington State.",
  url: "/articles/scams-after-a-death",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  about: ["Scams", "Fraud", "Estate", "Probate", "Identity theft", "Elder financial exploitation", "Washington State"],
});

const ScamsAfterADeath = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        ogType="article"
        title="Scams That Target Families After a Death: Warning Signs and What to Do (WA)"
        description="How scammers find grieving families, the most common scams after a death, warning signs, what to do if money already went out, and where to report in Washington State."
        jsonLd={jsonLd}
        ogImage="https://realpropertyplanning.com/scams-after-a-death-cover.webp"
      />
      <style>{TABLE_CSS}</style>
      <Header />
      <main id="main-content">
        <HeroBandTitle as="h1">{"Scams That Target Families After a Death"}</HeroBandTitle>

        <section className={sectionBase + " bg-background"}>
          <div className={contentWrap}>
            <article className={proseWrap}>
              <ArticleCover src="/scams-after-a-death-cover.webp" alt="Cover art: Scams That Target Families After a Death, a man at his kitchen table looking at his phone with concern" width={930} height={1240} />
              <p className={leadClass}>
                How scammers find grieving families, what the calls and emails sound like, and what to do before anyone pays or shares a password.
              </p>

              <h2 className={h2Class}>An Unexpected Call After a Loss</h2>
              <p className={pClass}>
                A few weeks ago I was talking with two friends at my gym, twin brothers whose father had recently passed away. One of them told me about a call he got. The caller said he was from their father's bank, and that there had been two suspicious attempts to withdraw money from the account.
              </p>
              <p className={pClass}>
                It sounded urgent and believable. The bank's real phone number even showed on his screen, as if the bank itself were calling. But something felt off, so he hung up and called the bank himself. The call had not come from the bank. It was a scammer, trying to get him to give out the information needed to get into his father's account.
              </p>
              <p className={pClass}>
                He did exactly the right thing. Not everyone does, especially in the first weeks after a death. In more than 20 years of estate sales and probate cases, I have seen families targeted again and again, often within days of losing someone. That conversation is why I wrote this.
              </p>

              <p className={pClass}><strong className="text-foreground">Quick check: true or false?</strong></p>
              <ol className={olClass}>
                <li>A family member has to pay a parent's credit card debt after the parent dies.</li>
                <li>If caller ID shows your bank's name, the call is from your bank.</li>
                <li>In a Washington probate, a creditor's claim against the estate is made in writing, not by a phone demand.</li>
                <li>Wiring instructions for a home sale often change at the last minute.</li>
              </ol>
              <p className={pClass}>The answers are in the article below.</p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Why grieving families are targeted</h2>
              <p className={pClass}>
                Scammers read the same public notices everyone else can. The Consumer Financial Protection Bureau warns that some {ext(CFPB_OBIT, "check obituaries and other legal notices, then pose as debt collectors")} when they contact the family.
              </p>
              <p className={pClass}>
                In Washington State, probate adds another public record. When a personal representative gives notice to creditors, the notice is filed with the court and {ext("https://app.leg.wa.gov/rcw/default.aspx?cite=11.40.020", "published once a week for three weeks in a legal newspaper")}. It names the personal representative and gives an address for claims.
              </p>
              <p className={pClass}>The timing also works in a scammer's favor:</p>
              <ul className={ulClass}>
                <li>The family is grieving and short on sleep.</li>
                <li>Most people have never handled an estate, so an unfamiliar demand can sound normal.</li>
                <li>Money is moving: final bills, insurance, bank accounts, sometimes the sale of a house.</li>
                <li>An older surviving spouse may be handling the finances alone for the first time.</li>
              </ul>

              <hr className={hrClass} />

              <h2 className={h2Class}>The most common scams after a death</h2>
              <p className={pClass}>Most of these arrive by phone, text or email, and each one pushes for money or information right away.</p>
              <div className="rpp-sc-scroll">
                <table className="rpp-sc-table">
                  <thead><tr><th>Scam</th><th>What it sounds like</th><th>What is actually true</th></tr></thead>
                  <tbody>
                    {SCAMS.map((s) => (
                      <tr key={s.name}>
                        <td>{s.name}</td>
                        <td data-label="What it sounds like">{s.sounds}</td>
                        <td data-label="What is actually true">{s.truth}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={answerClass}>
                <strong>Quiz answer 1: false.</strong> A family member generally does not owe a parent's debt unless it was shared, such as a joint account. An authorized user on a credit card is not responsible for its balance. More in{" "}
                <Link to="/guides/debts-after-death-washington" className={inlineLink}>who pays a parent's debts after they die</Link>.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Warning signs</h2>
              <p className={pClass}>Any one of these is reason to stop and check before doing anything else:</p>
              <ul className={ulClass}>
                <li><strong>A deadline measured in hours.</strong> &ldquo;Today,&rdquo; &ldquo;before 5 p.m.&rdquo; or &ldquo;before the account is closed.&rdquo;</li>
                <li><strong>A request for a code, password or PIN.</strong> No real bank, agency or company needs the code it just texted you.</li>
                <li><strong>An unusual way to pay.</strong> Gift cards, wire transfers, cryptocurrency or a payment app.</li>
                <li><strong>A request for secrecy.</strong> &ldquo;Don't tell your brother&rdquo; or &ldquo;keep this between us.&rdquo;</li>
                <li><strong>Threats.</strong> Arrest, a lawsuit, frozen accounts or lost benefits.</li>
                <li><strong>A request to move money to a &ldquo;safe&rdquo; account.</strong> A real bank never asks this.</li>
                <li><strong>A stranger asking for a copy of the death certificate</strong> or the person's Social Security number.</li>
                <li><strong>A familiar name on caller ID.</strong> Caller ID can be faked, so it proves nothing.</li>
              </ul>
              <p className={answerClass}>
                <strong>Quiz answer 2: false.</strong> A scammer can make caller ID show a bank's name and its real phone number. That is exactly what happened in the call at the top of this article.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Stop. Hang up. Verify.</h2>
              <p className={pClass}>Three words worth writing on a card by the phone:</p>
              <ol className={olClass}>
                <li><strong>Stop.</strong> Do not pay, sign, click or share anything during the call or from the email.</li>
                <li><strong>Hang up.</strong> A real business or agency will still be there in an hour. Saying &ldquo;I'll call you back&rdquo; is enough.</li>
                <li><strong>Verify.</strong> Call the bank, agency or company yourself, at a number you look up: the back of a card, a statement or the organization's own website. Never use the number the caller gives you.</li>
              </ol>
              <p className={pClass}>
                Before paying any bill tied to the estate, ask for it in writing. A legitimate debt collector {ext(CFPB_OBIT, "must give details about the debt")}, usually in the first conversation or within five days.
              </p>
              <p className={answerClass}>
                <strong>Quiz answer 3: true.</strong> When an estate is in probate and notice to creditors has been given, a creditor makes its claim by{" "}
                {ext("https://app.leg.wa.gov/RCW/default.aspx?cite=11.40.030", "serving it on the personal representative and filing it with the court")}. A phone call demanding payment is not how a claim works.
              </p>
              <p className={pClass}>
                Older parents often get these calls first. Going over these three steps with them, before anything happens, is one of the most useful things a family can do.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Protecting the identity of the person who died</h2>
              <p className={pClass}>A person's name and Social Security number can still be used to open credit after they die. A few early steps close that door:</p>
              <ol className={olClass}>
                <li><strong>Keep the obituary short on personal details.</strong> Leave out the exact birth date, home address and mother's maiden name.</li>
                <li><strong>Confirm Social Security knows.</strong> The funeral home usually reports the death, but it is worth checking.</li>
                <li><strong>Put a deceased alert on the credit file.</strong> A spouse or the executor sends the credit bureaus a copy of the death certificate and proof of their authority. {ext("https://www.experian.com/blogs/ask-experian/how-to-notify-experian-that-someone-has-died/", "Notifying one bureau is enough")}: it passes the notice to the other two.</li>
                <li><strong>Tell the banks and card companies.</strong> Close individual accounts, and ask how joint accounts will be handled.</li>
                <li><strong>Forward the mail.</strong> Bills show which accounts are open, and statements stay out of the mailbox at an empty house.</li>
                <li><strong>Watch for new accounts.</strong> Calls about an account opened after the death are a sign of identity theft. Report it at {ext("https://www.identitytheft.gov", "IdentityTheft.gov")} and to the local police.</li>
              </ol>
              <p className={pClass}>
                Which death certificate to send matters too. Washington State's {ext("https://doh.wa.gov/licenses-permits-and-certificates/vital-records/ordering-vital-record/death-record", "long form shows the Social Security number and cause of death")}. The short form leaves both out, and it is often enough for real estate and probate. See <Link to="/articles/death-certificate-washington" className={inlineLink}>how to obtain a death certificate in Washington State</Link>.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>The house: wire fraud and unsolicited offers</h2>
              <p className={pClass}>A house is often the largest thing an estate owns, and selling it moves a large amount of money at once. Two risks come up most often.</p>
              <p className={pClass}>
                <strong>Wire fraud at closing.</strong> Criminals break into email accounts of buyers, agents or title companies, then{" "}
                {ext("https://www.consumerfinance.gov/about-us/blog/mortgage-closing-scams-how-protect-yourself-and-your-closing-funds/", "send fake wiring instructions")} that look real. Sellers receiving sale proceeds face the same trick in reverse: an email asking to change where the money goes.
              </p>
              <ul className={ulClass}>
                <li>Settle at the start, by phone, how money will be sent and received.</li>
                <li>Treat any email that changes account numbers as suspect, even if it looks right.</li>
                <li>Confirm every change by calling the escrow or title officer at a number you already have, not one in the email.</li>
              </ul>
              <p className={answerClass}>
                <strong>Quiz answer 4: false.</strong> The National Association of Realtors notes that{" "}
                {ext("https://www.nar.realtor/financing-credit/protect-your-money-from-mortgage-closing-scams-when-buying-a-home", "it is extremely rare for wiring instructions to change at the last minute")}, or to arrive by email.
              </p>
              <p className={pClass}>
                <strong>Unsolicited offers.</strong> Letters, texts and calls offering cash for the house often start soon after a death. Some come from investors who will pay far below market value. Others come from wholesalers who sign a contract and then sell it to someone else for a fee. Before signing anything, find out what the house is worth. See{" "}
                <Link to="/guides/sell-inherited-house-broker-wholesaler-flipper" className={inlineLink}>broker, wholesaler or flipper</Link> for how these offers differ.
              </p>
              <p className={pClass}>
                An empty house is also at risk. Change the locks, keep the insurance in force and have someone check on it regularly. The{" "}
                <Link to="/estate-probate-inherited-property/first-steps" className={inlineLink}>first steps after a death</Link> guide covers securing the property.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>If money or information already went out</h2>
              <p className={pClass}>Speed matters more than embarrassment. Scammers count on people waiting.</p>
              <ol className={olClass}>
                <li><strong>Call the bank's fraud department now,</strong> using the number on the card or statement. For a wire, ask the bank to recall it. The sooner, the better the chance of getting money back.</li>
                <li><strong>Report a wire or online fraud to the FBI</strong> at {ext("https://www.ic3.gov", "IC3.gov")}.</li>
                <li><strong>If a code, password or remote access was given,</strong> change passwords from a different device and tell the bank which accounts may be exposed.</li>
                <li><strong>If personal information was shared,</strong> follow the recovery steps at {ext("https://www.identitytheft.gov", "IdentityTheft.gov")}.</li>
                <li><strong>Report the scam to the FTC</strong> at {ext("https://reportfraud.ftc.gov", "ReportFraud.ftc.gov")}.</li>
                <li><strong>If an older or vulnerable adult was taken advantage of,</strong> report it to Washington Adult Protective Services (below).</li>
              </ol>
              <p className={pClass}>Keep notes: dates, phone numbers, names used, amounts and how money was sent.</p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Where to report</h2>
              <div className="rpp-sc-scroll">
                <table className="rpp-sc-table">
                  <thead><tr><th>Situation</th><th>Where to report</th></tr></thead>
                  <tbody>
                    <tr><td>Money lost by wire or online</td><td data-label="Where to report">The bank's fraud department first, then {ext("https://www.ic3.gov", "IC3.gov")} (FBI)</td></tr>
                    <tr><td>Any scam or fake caller</td><td data-label="Where to report">{ext("https://reportfraud.ftc.gov", "ReportFraud.ftc.gov")} (Federal Trade Commission)</td></tr>
                    <tr><td>Identity theft, including of the person who died</td><td data-label="Where to report">{ext("https://www.identitytheft.gov", "IdentityTheft.gov")} and the local police</td></tr>
                    <tr><td>An older or vulnerable adult being exploited</td><td data-label="Where to report">Washington Adult Protective Services, <a href="tel:18777346277" className={inlineLink}>1-877-734-6277</a> (TTY 1-833-866-5595), or {ext("https://www.dshs.wa.gov/altsa/reportadultabuse", "report online")}</td></tr>
                    <tr><td>A business acting dishonestly in Washington State</td><td data-label="Where to report">{ext("https://www.atg.wa.gov/consumer-protection", "Washington State Attorney General")}, consumer protection</td></tr>
                  </tbody>
                </table>
              </div>
              <p className={pClass}>If someone is in danger, call 911.</p>

              <hr className={hrClass} />

              <p className={pClass + " text-[15px] md:text-base italic"}>
                This page is general information, not legal or financial advice. Last reviewed December 2026.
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

export default ScamsAfterADeath;
