import Header from "@/components/Header";
import HeroBandTitle from "@/components/HeroBandTitle";
import Footer from "@/components/Footer";
import DisclaimerSection from "@/components/DisclaimerSection";
import SEOHead from "@/components/SEOHead";
import { Link } from "react-router-dom";
import { Heart, ShieldCheck, Users, Briefcase } from "lucide-react";
import { FEATURED_APPRAISER, FEATURED_BROKER, HUB_FOUNDER_NAME } from "@/data/featuredProfessionals";
import IntentCTA from "@/components/IntentCTA";
import QuickAnswers from "@/components/QuickAnswers";
import PageFAQ from "@/components/PageFAQ";
import PoaLimits from "@/components/guides/PoaLimits";
import ArticleContents from "@/components/ArticleContents";
import ArticleRecord from "@/components/ArticleRecord";
import { useRef } from "react";

const sectionBase = "py-14 md:py-20";
const contentWrap = "container px-6 lg:px-8";
const proseWrap = "max-w-3xl mx-auto";
const h2Class = "font-serif text-2xl md:text-3xl font-semibold text-foreground mb-6";
const pClass = "text-muted-foreground text-[17px] md:text-lg leading-[1.8] mb-5 last:mb-0";

const hrClass = "my-10 border-border/60";
const listClass = "list-disc pl-6 mb-5 text-foreground text-[17px] md:text-lg leading-[1.8] space-y-2";
const inlineLink = "text-gold font-semibold underline underline-offset-2 hover:text-gold/80 transition-colors";
const R = ({ cite }: { cite: string }) => (
  <a className={inlineLink} href={`https://app.leg.wa.gov/RCW/default.aspx?cite=${cite}`} target="_blank" rel="noopener noreferrer">RCW {cite}</a>
);
const poaTypes = [
  ["Financial power of attorney", "Authorizes designated financial and property-related decisions."],
  ["Healthcare power of attorney", "Authorizes designated medical and healthcare decisions."],
  ["Durable power of attorney", "Allows authority to continue after the principal becomes incapacitated."],
  ["Limited or special power of attorney", "Restricts authority to specific responsibilities or transactions."],
  ["General power of attorney", "Provides broader authority, subject to the document and applicable law."],
  ["Springing power of attorney", "Becomes effective when a specified event or condition occurs."],
];
const recordTypes = [
  ["Bank statements", "Document account activity and balances."],
  ["Receipts and invoices", "Establish the purpose of expenditures."],
  ["Checks and payment records", "Verify payments made on behalf of the principal."],
  ["Mileage and travel records", "Document potentially reimbursable travel."],
  ["Time logs", "Establish the extent of services provided."],
  ["Important correspondence", "Document communications and decisions."],
  ["Legal documents", "Establish the scope of the agent's authority."],
];

const howWeHelpCards = [
  {
    icon: <ShieldCheck className="h-6 w-6 text-gold" aria-hidden="true" />,
    title: "Certified Home Valuation",
    text: "An appraisal that documents fair market value and supports the agent's decision.",
  },
  {
    icon: <Briefcase className="h-6 w-6 text-gold" aria-hidden="true" />,
    title: "Real Estate Brokerage",
    text: "Representation for the sale of the property, from preparation through closing.",
  },
  {
    icon: <Heart className="h-6 w-6 text-gold" aria-hidden="true" />,
    title: "Calm Guidance",
    text: "Clear communication that respects both the agent's responsibility and the principal's dignity.",
  },
  {
    icon: <Users className="h-6 w-6 text-gold" aria-hidden="true" />,
    title: "Working Alongside Your Advisors",
    text: "Communication with the attorney, senior move manager, and other professionals you have chosen, so the sale fits the rest of the plan.",
  },
];

const relatedPages = [
  { title: "Memory Care Costs", href: "/articles/memory-care-costs" },
  { title: "What Is a Will?", href: "/articles/do-you-have-a-will" },
  { title: "Adult Family Homes", href: "/senior-living/adult-family-homes" },
  { title: "Senior Transitions", href: "/senior-transitions" },
  { title: "Find a Professional", href: "/featured-professionals" },
  { title: "Real Estate Appraiser", href: "/real-estate-appraiser" },
  { title: "For Attorneys", href: "/for-attorneys" },
  { title: "How to Move Elderly Parents", href: "/guides/senior-transition-differences" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Power of Attorney: More Than a Signature",
  description: "Learn how powers of attorney work in Washington State, including financial and healthcare authority, legal duties, compensation, real estate and lessons from firsthand experience.",
  author: { "@type": "Person", name: HUB_FOUNDER_NAME },
  dateModified: "2026-12-30",
  url: "https://realpropertyplanning.com/power-of-attorney",
};

const PowerOfAttorney = () => {
  const articleRef = useRef<HTMLElement>(null);
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        ogType="article"
        title="Power of Attorney in Washington State: Authority and Responsibilities"
        description={jsonLd.description}
        jsonLd={jsonLd}
      />
      <Header />
      <main id="main-content">

        {/* Hero */}
        <HeroBandTitle as="h1">Power of Attorney: More Than a Signature</HeroBandTitle>

        <section className={sectionBase + " bg-background"}>
          <div className={contentWrap}>
            <article className={proseWrap} ref={articleRef}>
              <p className="text-lg md:text-xl italic text-foreground leading-[1.75] mb-6">Understanding the authority, responsibilities and personal commitment behind one of life's most important legal documents.</p>
              <p className={pClass}><strong>By {HUB_FOUNDER_NAME}, Founder of Real Property Planning, Washington State Licensed Real Estate Broker and Certified Residential Appraiser</strong></p>
              <ArticleContents articleRef={articleRef} />

              <h2 className={h2Class}>A responsibility I had not anticipated</h2>
              <p className={pClass}>Several years ago, I received a telephone call from the director of a rehabilitation center. My elderly next-door neighbor, who was living with dementia, needed someone willing to accept the responsibilities associated with a power of attorney.</p>
              <p className={pClass}>Apparently, none of his family members or friends were willing to take on the role.</p>
              <p className={pClass}>I had gotten to know him through numerous conversations and by helping him and his former wife, with whom he lived, with minor household chores and grocery shopping. Both had physical limitations.</p>
              <p className={pClass}>I did not necessarily feel obligated to accept the responsibility, but something inside me told me it was the right thing to do.</p>
              <p className={pClass}>So I said yes.</p>
              <p className={pClass}>To be completely honest, I had very little understanding of what I was agreeing to.</p>
              <p className={pClass}>One of my first lessons came when I visited his bank. A bank representative reviewed the power of attorney and informed me that the document did not give me the authority to manage his bank account.</p>
              <p className={pClass}>I contacted the attorney representing my neighbor, and a new power of attorney was prepared. Fortunately, my neighbor still had the mental capacity to understand and authorize the changes.</p>
              <p className={pClass}>It was the beginning of an education that would last approximately two and a half years.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>What is a power of attorney?</h2>
              <p className={pClass}>A power of attorney (POA) is a legal document that allows one person to authorize another person to act on their behalf in designated matters.</p>
              <p className={pClass}>The person granting the authority is known as the <strong>principal</strong>, and the person receiving that authority is known as the <strong>agent</strong>, sometimes referred to as an attorney-in-fact.</p>
              <p className={pClass}>Despite the terminology, the agent does not need to be an attorney.</p>
              <p className={pClass}>A power of attorney can be particularly valuable when someone:</p>
              <ul className={listClass}>
                <li>Experiences declining cognitive abilities.</li>
                <li>Develops a serious illness or disability.</li>
                <li>Undergoes surgery or extended hospitalization.</li>
                <li>Becomes physically unable to manage personal affairs.</li>
                <li>Travels or lives outside the area.</li>
                <li>Needs assistance managing financial or real estate matters.</li>
                <li>Wants to prepare for the possibility of future incapacity.</li>
              </ul>
              <p className={pClass}>A power of attorney does not, by itself, take away a person's independence or ownership of their assets. It establishes authority for another person to act within defined boundaries.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>Understanding the different types of power of attorney</h2>
              <p className={pClass}>One of the most important things to understand is that not all powers of attorney provide the same authority.</p>
              <dl className="space-y-3 mb-5">
                {poaTypes.map(([type, purpose]) => (
                  <div key={type} className="border-b border-border pb-3">
                    <dt className="font-semibold text-foreground text-[17px] md:text-lg">{type}</dt>
                    <dd className={pClass}>{purpose}</dd>
                  </div>
                ))}
              </dl>
              <p className={pClass}>These categories can overlap. For example, a financial power of attorney can also be durable.</p>
              <p className={pClass}>In Washington State, a power of attorney generally becomes effective upon execution unless the document specifies a future date or triggering event (<R cite="11.125.090" />). It ends upon incapacity unless the document provides for authority to continue despite incapacity (<R cite="11.125.040" />).</p>
              <p className={pClass}>The wording matters. As I discovered at my neighbor's bank, simply being named as an agent does not necessarily mean that the document authorizes the actions that need to be taken.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>What the responsibility actually looks like</h2>
              <p className={pClass}>Over the approximately two and a half years that I served as my neighbor's agent, I estimate that I devoted an average of five hours each week to helping him.</p>
              <p className={pClass}>That amounts to approximately 650 hours.</p>
              <p className={pClass}>Some weeks were relatively uneventful. Others required considerably more attention.</p>
              <p className={pClass}>My responsibilities and the personal assistance I provided included:</p>
              <ul className={listClass}>
                <li>Managing his bank account.</li>
                <li>Paying his bills and residential care expenses.</li>
                <li>Writing checks to his <Link to="/senior-living/adult-family-homes" className={inlineLink}>Adult Family Home</Link>.</li>
                <li>Purchasing clothing and personal necessities.</li>
                <li>Visiting him at rehabilitation and residential care facilities.</li>
                <li>Meeting him at medical appointments.</li>
                <li>Responding to emergency room visits.</li>
                <li>Providing consent for authorized medical procedures and prescriptions.</li>
                <li>Maintaining records of financial transactions.</li>
              </ul>
              <p className={pClass}>Some of these activities were part of my legal responsibilities, while others were things I chose to do because he needed assistance.</p>
              <p className={pClass}>As his dementia progressed, the nature of our relationship changed. Eventually, he reached a point where he no longer recognized me.</p>
              <p className={pClass}>Fortunately, before that happened, I had gotten to know him well enough that many of the decisions I made reflected wishes he had previously expressed.</p>
              <p className={pClass}>That is one of the reasons I believe it is so important for the relationship between the principal and the agent to be established while meaningful conversations can still take place.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>Financial decisions and healthcare decisions are different</h2>
              <p className={pClass}>Being entrusted with someone's financial affairs is considerably different from being entrusted with decisions that may affect their health, quality of life or even the end of their life.</p>
              <p className={pClass}>Someone who is exceptionally good at managing money may not be the person best suited to make difficult medical decisions.</p>
              <p className={pClass}>I experienced another side of this responsibility within my own family.</p>
              <p className={pClass}>One of my sisters had accepted the role of power of attorney for my mother. After my mother sustained a serious brain injury, my sister was placed in the difficult position of communicating with the surgeon and requesting that life-sustaining treatment continue long enough for all of my siblings and me to be present during my mother's final days.</p>
              <p className={pClass}>Managing someone's bank account and facing decisions surrounding the end of someone's life are two very different responsibilities.</p>
              <p className={pClass}>Families should consider whether one individual is suited to both roles or whether those responsibilities would be better divided between different people.</p>
              <p className={pClass}>A healthcare power of attorney (<R cite="11.125.400" />) should also be coordinated with other important documents, such as healthcare directives and, when appropriate, medical orders concerning resuscitation and life-sustaining treatment.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>The importance of establishing a power of attorney early</h2>
              <p className={pClass}>Many people postpone preparing a power of attorney because they are healthy, independent and capable of managing their own affairs.</p>
              <p className={pClass}>Ironically, that is often the best time to establish one.</p>
              <p className={pClass}>Waiting until a medical emergency, serious accident or advanced cognitive decline occurs can significantly complicate the process.</p>
              <p className={pClass}>A diagnosis of dementia does not automatically mean that someone lacks the legal capacity to execute a power of attorney. However, the individual's ability to understand the document and the authority being granted is essential.</p>
              <p className={pClass}>Once someone no longer possesses the necessary legal capacity, establishing a new power of attorney may no longer be possible. Depending on the circumstances, a court-appointed guardianship or conservatorship may need to be considered.</p>
              <p className={pClass}>Early planning allows both parties to discuss expectations, responsibilities, personal wishes and limitations without the pressure of an immediate crisis.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>The legal responsibilities of an agent</h2>
              <p className={pClass}>Accepting an appointment under a power of attorney establishes a fiduciary relationship. The agent is entrusted with acting on behalf of another person and must comply with applicable legal duties.</p>
              <p className={pClass}>Under Washington's Uniform Power of Attorney Act, an agent must act in good faith, within the granted authority and in accordance with the principal's reasonable expectations as far as the agent knows them, or otherwise in the principal's best interest. Unless the document provides otherwise, the agent must also act loyally and with appropriate care, avoid conflicts that impair impartiality, and keep a record of transactions.</p>
              <p className={pClass}>An agent who misuses that authority or violates applicable fiduciary duties may face legal and financial consequences.</p>
              <p className={pClass}>The governing Washington statute is <R cite="11.125.140" /> — agents' duties, liability and disclosures.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>Keeping records and protecting yourself</h2>
              <p className={pClass}>Throughout the time I managed my neighbor's finances, I maintained records of his expenditures and financial transactions.</p>
              <p className={pClass}>Although no one was actively overseeing what I was doing, I anticipated that after he passed away, family members might want to review how his money had been managed.</p>
              <p className={pClass}>I wanted to be able to account for every financial decision I made on his behalf.</p>
              <p className={pClass}>Anyone accepting financial authority under a power of attorney should establish an organized recordkeeping system from the beginning.</p>
              <dl className="space-y-3 mb-5">
                {recordTypes.map(([record, purpose]) => (
                  <div key={record} className="border-b border-border pb-3">
                    <dt className="font-semibold text-foreground text-[17px] md:text-lg">{record}</dt>
                    <dd className={pClass}>{purpose}</dd>
                  </div>
                ))}
              </dl>
              <p className={pClass}>Personal funds should be kept separate from the principal's funds. Transactions should be documented, and expenditures should have a legitimate purpose benefiting the principal.</p>
              <p className={pClass}>Good recordkeeping is not simply about protecting the person being represented. It also helps protect the person who has accepted the responsibility.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>Can an agent be compensated?</h2>
              <p className={pClass}>This was something I did not fully understand when I accepted the responsibility.</p>
              <p className={pClass}>I performed all of my duties voluntarily. It was not until later that I learned I could potentially have received compensation for my time and reimbursement for expenses.</p>
              <p className={pClass}>Looking back at the number of hours I devoted to helping my neighbor and the miles I put on my vehicle, I probably should have established an arrangement from the beginning.</p>
              <p className={pClass}>Under <R cite="11.125.120" />, Washington law generally entitles an agent to reasonable compensation and reimbursement for expenses reasonably incurred on behalf of the principal, unless the document provides otherwise.</p>
              <p className={pClass}>Accepting reasonable compensation does not diminish the generosity or commitment of the person providing assistance.</p>
              <p className={pClass}>Compensation arrangements should be discussed in advance whenever possible, documented appropriately and reviewed with an attorney when questions arise.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>Power of attorney and real estate</h2>
              <p className={pClass}>For many families, real estate represents the principal's largest financial asset.</p>
              <p className={pClass}>When an aging homeowner transitions into assisted living, <Link to="/articles/memory-care-costs" className={inlineLink}>memory care</Link> or an Adult Family Home, selling their property may become necessary to help fund ongoing care.</p>
              <p className={pClass}>However, an agent should never assume that having a power of attorney automatically authorizes a real estate transaction.</p>
              <p className={pClass}>Depending on the authority granted, an agent may be permitted to sell, purchase, lease, mortgage or otherwise manage real property on behalf of the principal.</p>
              <p className={pClass}>Washington addresses real property authority under <R cite="11.125.270" />.</p>
              <p className={pClass}>Before proceeding with a property sale, the power of attorney should be reviewed to determine whether it remains effective, covers the proposed transaction and satisfies applicable title, escrow and recording requirements.</p>
              <p className={pClass}>Consulting an attorney and involving the title and escrow company early in the process can help prevent unnecessary delays.</p>
              <p className={pClass}>The agent should also recognize that the property and any proceeds from its sale continue to belong to the principal. The authority to sell a property does not create personal ownership of it.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>Choosing the right person</h2>
              <p className={pClass}>Based on my experience, four qualities stand out when considering someone for this responsibility.</p>
              <dl className="space-y-4 mb-5">
                <div><dt className="font-semibold text-foreground text-lg">Honesty</dt><dd className={pClass}>The individual must be trustworthy, particularly when managing money and making decisions that may not be subject to immediate oversight.</dd></div>
                <div><dt className="font-semibold text-foreground text-lg">Responsibility</dt><dd className={pClass}>The individual must understand that accepting the appointment involves obligations that cannot simply be ignored when they become inconvenient.</dd></div>
                <div><dt className="font-semibold text-foreground text-lg">Communication</dt><dd className={pClass}>The individual must be willing to listen, ask questions and communicate effectively with the principal, family members when appropriate, and professionals.</dd></div>
                <div><dt className="font-semibold text-foreground text-lg">Reliability</dt><dd className={pClass}>The individual must be someone who can be depended upon when circumstances become difficult or unexpected.</dd></div>
              </dl>
              <p className={pClass}>Being someone's closest relative does not necessarily make that person the best candidate.</p>
              <p className={pClass}>Availability, judgment, organizational skills, geographic proximity and willingness to accept the responsibility should also be considered.</p>
              <p className={pClass}>Naming a successor agent is another important consideration should the original agent become unable or unwilling to continue serving (<R cite="11.125.110" />).</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>Questions to ask before accepting a power of attorney</h2>
              <p className={pClass}>If someone asks you to serve as their agent, it is reasonable to request time to understand what you are being asked to do.</p>
              <p className={pClass}>Consider discussing the following questions before accepting:</p>
              <ul className={listClass}>
                <li>What specific authority will the document provide?</li>
                <li>When will that authority become effective?</li>
                <li>What financial and healthcare responsibilities are anticipated?</li>
                <li>What are the individual's wishes concerning future care?</li>
                <li>How much time might the responsibilities require?</li>
                <li>Will expenses be reimbursed or compensation provided?</li>
                <li>Where are important financial and legal documents located?</li>
                <li>Who should be contacted in an emergency?</li>
                <li>Is there an attorney available to provide guidance?</li>
                <li>Who will take over if the agent can no longer serve?</li>
              </ul>
              <p className={pClass}>Had I understood these considerations before accepting the responsibility for my neighbor, I would have been much better prepared.</p>
              <p className={pClass}>I would also encourage anyone considering the role to speak with someone who has previously served as an agent. There is considerable value in learning from someone else's experience.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>What a power of attorney cannot do</h2>
              <p className={pClass}>A power of attorney is an important planning tool, but it has limitations.</p>
              <p className={pClass}>It does not automatically authorize every possible financial or healthcare decision. In Washington, actions such as making gifts, changing beneficiary designations or modifying trusts require express authorization and must comply with applicable law (<R cite="11.125.240" />).</p>
              <p className={pClass}>It does not replace a <Link to="/articles/do-you-have-a-will" className={inlineLink}>will</Link>, establish inheritance rights or automatically authorize someone to administer an estate.</p>
              <p className={pClass}>Most importantly, it does not give the agent permission to disregard the principal's rights, personal wishes or interests.</p>
              <p className={pClass}>The document should be prepared to reflect the individual's circumstances rather than simply granting authority without considering its potential consequences.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>What happens when the principal passes away?</h2>
              <p className={pClass}>A common misconception is that an agent can continue managing someone's affairs after their death.</p>
              <p className={pClass}>In Washington State, a power of attorney terminates upon the death of the principal (<R cite="11.125.100" />).</p>
              <p className={pClass}>Responsibility for administering the deceased person's estate generally transitions to the legally authorized personal representative, trustee or other appropriate party, depending on how the assets are held.</p>
              <p className={pClass}>When my neighbor passed away, I turned over the financial records I had maintained, along with personal belongings of his that were in my possession.</p>
              <p className={pClass}>Having maintained those records throughout the relationship made that transition considerably easier.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>Who should prepare a power of attorney?</h2>
              <p className={pClass}>An estate planning attorney or elder law attorney is generally the most appropriate professional to consult when preparing a power of attorney.</p>
              <p className={pClass}>Although standardized forms are available, the experience I had with my neighbor illustrates why the existence of a document does not guarantee that it provides the necessary authority.</p>
              <p className={pClass}>An attorney can help address financial responsibilities, healthcare decisions, incapacity, real estate transactions, successor agents, compensation arrangements and safeguards against misuse.</p>
              <p className={pClass}>Washington generally requires a power of attorney to be signed and dated by the principal, with the signature acknowledged before a notary or other authorized official, or attested by at least two qualified witnesses (<R cite="11.125.050" />). Discuss notarization with the attorney, especially if real estate or bank transactions are anticipated.</p>
              <h3 className="font-serif text-xl font-semibold text-foreground mt-6 mb-4">What does it cost?</h3>
              <p className={pClass}>The cost of preparing a power of attorney varies depending on the attorney, the complexity of the individual's circumstances and whether the document is prepared as part of a broader estate plan.</p>
              <p className={pClass}>For general budgeting purposes, a straightforward attorney-prepared power of attorney may cost a few hundred dollars. For example, one Kent law office <a href="https://iddinslaw.com/services/estate-planning/" target="_blank" rel="noopener noreferrer" className={inlineLink}>publishes a $250 fee for a financial power of attorney</a>. This is a single published price, not a statewide estimate or a recommendation. More complex arrangements or comprehensive estate planning packages can cost substantially more. Ask for a written quote covering the documents you need.</p>
              <p className={pClass}>The cost of obtaining appropriate legal guidance should be weighed against the potential financial and emotional consequences of having an inadequate document when it is needed most.</p>
              <p className={pClass}>See the <Link to="/featured-professionals" className={inlineLink}>professional directory</Link> for independent professionals.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>Would I do it again?</h2>
              <p className={pClass}>Knowing everything I know today, would I still have accepted the responsibility for my neighbor?</p>
              <p className={pClass}>Yes.</p>
              <p className={pClass}>I would, however, have asked for more time to educate myself about the role, understand the documents and prepare for the responsibilities I was about to assume.</p>
              <p className={pClass}>When I accepted the appointment, I became focused on making sure that everything I did was appropriate, lawful and consistent with his wishes. The concern about making a mistake kept me attentive to the decisions I was making on his behalf.</p>
              <p className={pClass}>Although the experience required a considerable amount of my time, I felt good about making someone else's needs a priority.</p>
              <p className={pClass}>There was also something else I considered.</p>
              <p className={pClass}>Someday, I may find myself in a position where I need to ask someone to accept that same responsibility for me.</p>
              <p className={pClass}>I hope that when that day comes, the person I ask will be willing, capable and better prepared than I was when I first said yes.</p>

              <hr className={hrClass} />
              <h2 className={h2Class}>Final thoughts</h2>
              <p className={pClass}>A power of attorney is more than a legal document prepared in anticipation of illness, aging or incapacity.</p>
              <p className={pClass}>It represents a relationship built on trust, respect and responsibility.</p>
              <p className={pClass}>For the person granting the authority, it provides an opportunity to determine who will represent their interests when assistance is needed.</p>
              <p className={pClass}>For the person accepting the authority, it is a commitment that deserves careful consideration, preparation and an understanding of the responsibilities involved.</p>
              <p className={pClass}><strong>The best time to establish that relationship is while both individuals are capable of having an open and meaningful conversation about what it will involve.</strong></p>
              <hr className={hrClass} />
              <h2 className={h2Class}>Related resources</h2>
              <ul className={listClass}>
                <li><R cite="11.125" /> — Washington State Uniform Power of Attorney Act</li>
                <li><R cite="11.125.050" /> — Execution requirements</li>
                <li><R cite="11.125.400" /> — Healthcare authority</li>
                <li><R cite="11.125.100" /> — Termination of power of attorney</li>
              </ul>
              <p className={pClass}><em>This article is provided for educational purposes and reflects the author's personal and professional experiences. It is not intended to provide legal advice. Readers should consult a qualified Washington State attorney regarding their individual circumstances.</em></p>
              <ArticleRecord />
            </article>
          </div>
        </section>
        <QuickAnswers />

                {/* Why Certified Appraisal Matters */}
        <section className={sectionBase + " bg-secondary"}>
          <div className={contentWrap}>
            <div className={proseWrap}>
              <h2 className={h2Class}>Why a Certified Appraisal Matters When Acting Under Power of Attorney</h2>
              <p className={pClass}>
                When selling a property on behalf of someone else, an agent under Power of Attorney has a legal duty to act in the principal's best interests. An appraisal from a Washington State certified residential appraiser offers an independent, documented opinion of market value, which helps protect the agent if anyone later asks whether the property was sold fairly.
              </p>
              <p className={pClass}>
                It also provides documentation that courts, family members, and financial institutions may require. {FEATURED_APPRAISER.name}, the featured appraiser on this site ({FEATURED_APPRAISER.firm}, WA #{FEATURED_APPRAISER.licenseNumber}), provides certified residential appraisals that meet this standard throughout Washington State, independently of Real Property Planning, which holds no licenses.
              </p>
            </div>
          </div>
        </section>

        <PoaLimits />

        {/* How We Help */}
        <section className={sectionBase + " bg-background"}>
          <div className={contentWrap}>
            <div className="max-w-4xl mx-auto">
              <h2 className={h2Class + " text-center"}>How a Featured Broker and Appraiser Work With Agents Under Power of Attorney</h2>
              <p className={pClass + " text-center max-w-3xl mx-auto mb-10"}>
                {FEATURED_BROKER.Role}, working through {FEATURED_BROKER.pronoun.possessive} own brokerage, works with agents who are responsible for someone else's property, often its most valuable asset, and often during a stressful time.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {howWeHelpCards.map((card) => (
                  <div key={card.title} className="bg-card rounded-2xl shadow-sm border border-border p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">{card.icon}</div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">{card.title}</h3>
                    </div>
                    <p className="text-muted-foreground text-[16px] leading-[1.75]">{card.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ merged from the retired /senior-living/power-of-attorneys page
            (Oct 4, 2026, Question Map step 8). */}
        <PageFAQ
          eyebrow="Power of Attorney FAQ"
          heading="Power of Attorney and Real Estate: More Questions"
          id="poa-faq"
          faqs={[
            {
              question: "Can a power of attorney be used to sell a house?",
              answer:
                "Yes. A properly executed power of attorney can authorize an agent to list, negotiate, and close the sale of real property on behalf of the principal. The document must give the agent authority over real property, and the title company handling the closing will review it before the sale closes.",
            },
            {
              question: "Does a power of attorney need to be recorded with the county?",
              answer:
                "Washington law does not require a power of attorney to be recorded. In practice, title companies usually require a POA used to sell real estate to be recorded with the county auditor's office where the property is located, along with the deed. Recording puts the document in the public record, and a recorded POA is not treated as revoked until a revocation is also recorded there (RCW 65.08.130).",
            },
            {
              question: "Will title companies accept any power of attorney?",
              answer:
                "Title companies review every POA, but Washington limits when a notarized one can be refused. Under RCW 11.125.200, a person asked to accept a notarized power of attorney must accept it, or request an agent's certification or a translation, within seven business days, and may refuse only for reasons the statute lists, such as a good-faith belief that the POA is not valid or that the agent lacks authority. A POA that was only witnessed, not notarized, does not get this protection, so notarization is the safer choice for real estate. A qualified attorney can review the document before a sale.",
            },
            {
              question: "What happens if the power of attorney document is outdated?",
              answer:
                "An outdated POA may not meet current legal standards or may lack the specific language required by title companies and lenders. If the document was created years ago, it's worth having an attorney review and update it before beginning a real estate transaction. Addressing this early prevents delays later.",
            },
            {
              question: "Can a power of attorney sign listing agreements and purchase contracts?",
              answer:
                "Yes, as long as the POA gives the agent authority over real property. The agent acting under the POA signs on behalf of the principal, and the listing agreement and purchase contract should clearly reflect this arrangement.",
            },
            {
              question: "What documentation is required to use a POA in a property sale?",
              answer:
                "At minimum, you'll need the power of attorney itself (title companies usually ask for the original or a certified copy), valid identification for the agent, and, in most cases, recording of the POA with the county, which title companies usually require even though state law does not. The title company may also ask the agent to sign a certification that the POA is still in effect. Title companies and lenders may request additional documentation depending on the specifics of the transaction.",
            },
            {
              question: "Can multiple people act as agents under a power of attorney?",
              answer:
                "Yes, a power of attorney can name more than one agent. Unless the document says otherwise, Washington requires co-agents to act jointly (RCW 11.125.110), so every named agent may need to sign the listing agreement, purchase contract, and closing documents. A document that lets each agent act alone avoids this.",
            },
            {
              question: "What's the difference between a general and durable power of attorney?",
              answer:
                "In Washington, a power of attorney ends when the principal becomes incapacitated unless it says it survives incapacity (RCW 11.125.040); a document with that wording is a durable power of attorney. Every power of attorney ends at the principal's death (RCW 11.125.100). For real estate situations involving aging or illness, a durable POA is usually the more appropriate and practical option.",
            },
          ]}
        />

        {/* Legal Authority Note */}
        <section className={sectionBase + " bg-secondary"}>
          <div className={contentWrap}>
            <div className={proseWrap}>
              <h2 className={h2Class}>Important Note About Legal Authority</h2>
              <p className={pClass}>
                Real Property Planning is a free educational resource and does not provide legal advice. Before taking any real estate action under Power of Attorney, {FEATURED_BROKER.role} strongly recommends consulting with a qualified Washington State attorney to confirm the scope and validity of your authority.
              </p>
              <p className={pClass}>
                The site doesn't make referrals. The people listed at the end of this page are ones the site's founder has met in person. Choose any Washington-licensed elder law attorney and check their license with the Washington State Bar Association (wsba.org).
              </p>
            </div>
          </div>
        </section>

        {/* Serving Statewide */}
        <section className={sectionBase + " bg-background"}>
          <div className={contentWrap}>
            <div className={proseWrap}>
              <h2 className={h2Class}>Serving Power of Attorney Agents Throughout Washington State</h2>
              <p className={pClass}>
                From Seattle and King County to Spokane, Bellingham, Tacoma, Olympia, and every community in between, {FEATURED_BROKER.Role} works with agents under Power of Attorney throughout Washington State.
              </p>
              <p className={pClass}>
                {FEATURED_BROKER.Role} handles both straightforward and complex situations.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-navy">
          <div className={contentWrap}>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary-foreground mb-4">
                Not Sure Where to Start?
              </h2>
              <p className="text-primary-foreground/90 text-lg leading-relaxed mb-8">
                A short conversation is usually the fastest way to sort out the next step. It is a practical talk about your situation and what makes sense next.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={`tel:${FEATURED_BROKER.phoneTel}`} className="rpp-poa-call no-underline inline-flex items-center justify-center gap-2 bg-white hover:bg-[#eef2f8] text-[#1B3A6B] font-semibold px-8 py-4 rounded-lg text-lg transition-colors">
                  Call {FEATURED_BROKER.phone}
                </a>
                <Link to="/contact" className="rpp-dark-surface no-underline inline-flex items-center justify-center bg-transparent hover:bg-white/10 text-primary-foreground font-semibold px-8 py-4 rounded-lg text-lg transition-colors border-2 border-white">
                  Send a Message
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related Pages */}
        <section className={sectionBase + " bg-secondary"}>
          <div className={contentWrap}>
            <div className="max-w-3xl mx-auto">
              <h2 className={h2Class + " text-center"}>Related Pages</h2>
              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                {relatedPages.map((page) => (
                  <Link
                    key={page.href}
                    to={page.href}
                    className="marquee-hover bg-card rounded-xl border border-border p-6 hover:shadow-md transition-shadow group"
                  >
                    <span className="font-serif text-lg font-semibold text-foreground group-hover:text-gold transition-colors">
                      {page.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <IntentCTA
          heading="Acting under a power of attorney for a property?"
          body="What the document lets you do, what a title company will accept, and how to document the value are questions to settle before listing. Ask about the property."
          buttonText="Ask about selling under a power of attorney"
          reason="estate-property"
          professional="broker"
        />
        <DisclaimerSection />
      </main>
      <Footer />
    </div>
  );
};

export default PowerOfAttorney;
