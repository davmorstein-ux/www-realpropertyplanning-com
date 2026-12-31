/** Owner-approved personal article revision (Dec 30, 2026). Shared by the React page and prerender. */
import { rcw } from "./probateGlossary";

const usc = (sec: string) => `https://www.law.cornell.edu/uscode/text/26/${sec}`;

export const SELL_PARENTS_HOUSE_DEMENTIA = {
  PATH: "/guides/sell-parents-house-dementia-washington",
  TITLE: "Selling a Parent's Home When They Have Dementia",
  SHORT_TITLE: "Selling a Parent's Home When They Have Dementia",
  SUBTITLE: "Navigating the legal, financial and emotional challenges of a difficult family decision.",
  DESCRIPTION:
    "Can a parent’s home be sold if they have dementia? A Washington guide to legal authority, protecting home equity, unpaid bills, care costs, Medicaid and taxes.",
  PUBLISHED: "2026-10-08",
  REVIEWED: "2026-12-30",
  SHORT_ANSWER:
    "Usually, yes. Who signs depends on where your parent is in the illness and what papers they signed earlier. If your parent can still understand the sale, they can sign themselves. If not, an agent under an effective durable power of attorney granting real estate authority may be able to sell it. If the house is in a living trust, the successor trustee may be able to act. With no other valid authority, a court-appointed conservator may be needed, with specific court authorization to sell the primary dwelling. If your parent is married, the spouse usually has to sign too. Before listing, check how the sale affects Medicaid and taxes.",
};

const SRC = {
  foreclosure: { label: "King County property tax foreclosure FAQs", href: "https://kingcounty.gov/depts/finance-business-operations/treasury/foreclosure/frequently-asked-questions.aspx" },
  durable: { label: "RCW 11.125.040", href: rcw("11.125.040") },
  realProperty: { label: "RCW 11.125.270", href: rcw("11.125.270") },
  express: { label: "RCW 11.125.240", href: rcw("11.125.240") },
  duties: { label: "RCW 11.125.140", href: rcw("11.125.140") },
  acceptance: { label: "RCW 11.125.200", href: rcw("11.125.200") },
  coAgents: { label: "RCW 11.125.110", href: rcw("11.125.110") },
  conservator: { label: "RCW 11.130.435", href: rcw("11.130.435") },
  community: { label: "RCW 26.16.030", href: rcw("26.16.030") },
  trustCert: { label: "RCW 11.98.075", href: rcw("11.98.075") },
  exclusion: { label: "26 U.S.C. § 121", href: usc("121") },
  stepUp: { label: "26 U.S.C. § 1014", href: usc("1014") },
};

export interface SphdSection {
  id: string;
  heading: string;
  paras: string[];
  cites: { label: string; href: string }[];
}

export const SPHD_SECTIONS: SphdSection[] = [
  {
    id: "condition",
    heading: "When a home's condition tells a story",
    paras: [
      "During my years as a residential real estate appraiser, I have learned that a property's condition can sometimes reveal changes taking place in the lives of those who occupy it.",
      "Overgrown vegetation, roofs covered with thick moss, peeling paint, broken windows and deteriorating walkways are often among the first things I notice.",
      "Inside, I have encountered stacks of boxes, accumulated personal belongings, kitchens filled with dirty dishes, heavily soiled carpeting, unpleasant odors and lights that no longer work.",
      "These conditions do not necessarily indicate dementia. Physical limitations, financial difficulties, depression and other circumstances can contribute to the deterioration of a home.",
      "However, they may indicate that someone who was once capable of maintaining their home is beginning to struggle.",
      "The question families may eventually need to address is not simply whether the home should be sold, but how to protect the homeowner's dignity, independence and financial well-being while making that decision."
    ],
    cites: [],
  },
  {
    id: "recognizing",
    heading: "Recognizing the things a parent may not share",
    paras: [
      "My mother lived in a rented apartment rather than a home she owned.",
      "As her dementia progressed, having conversations with her about her ability to continue living independently became increasingly difficult.",
      "I believe she still felt capable of managing her own affairs.",
      "After she passed away, my siblings and I discovered numerous notes she had written to help herself remember things.",
      "Those notes provided another perspective on what she had been experiencing.",
      "They were reminders of how someone living with cognitive decline may quietly adapt to their changing circumstances in an effort to maintain their independence.",
      "Family members may not always recognize how much effort a parent is making simply to get through each day."
    ],
    cites: [],
  },
  {
    id: "meaning",
    heading: "A home represents more than its market value",
    paras: [
      "Imagine waking up one morning and realizing that other people are beginning to make decisions for you.",
      "Someone may decide that it is no longer safe for you to drive. Others may become involved in determining what you wear, where you live, what you eat or how you spend your money.",
      "Then comes the possibility of having to leave the home in which you have spent much of your life.",
      "A home is often an elderly person's safe haven. It is familiar. It contains memories of raising children, celebrating holidays, entertaining friends and experiencing the many milestones of life.",
      "For someone living with dementia, familiar surroundings may provide an additional sense of comfort and security.",
      "Selling that home represents far more than a real estate transaction.",
      "It may represent the loss of another part of the person's independence."
    ],
    cites: [],
  },
  {
    id: "legal-authority",
    heading: "Can a parent's home be sold if they have dementia?",
    paras: [
      "**Yes, a home can generally be sold when its owner has dementia, provided the person signing the necessary documents has the legal capacity or authority to do so.**",
      "A dementia diagnosis does not automatically take away someone's ability to make decisions concerning their own property.",
      "In Washington State, the appropriate course of action depends on several factors:",
      "- Whether the homeowner still has the legal capacity to understand the transaction.\n- Whether a valid durable power of attorney provides authority over real estate.\n- Whether the property is held in a trust.\n- Whether other individuals have ownership rights.\n- Whether a court-appointed conservator is necessary.",
      "Being someone's adult child does not, by itself, provide the legal authority to sell their home."
    ],
    cites: [],
  },
  {
    id: "can-they-sign",
    heading: "When the homeowner can still make decisions",
    paras: [
      "Many individuals in the earlier stages of dementia remain capable of making meaningful financial and personal decisions.",
      "They may need additional time, assistance understanding documents or support from trusted family members.",
      "If a homeowner retains the necessary legal capacity, the decision to sell remains theirs.",
      "When concerns exist about their capacity to understand a transaction, consulting an elder law attorney and, where appropriate, a healthcare professional before listing the property can help prevent complications later.",
      "It is important to distinguish between helping someone make a decision and making that decision for them."
    ],
    cites: [],
  },
  {
    id: "power-of-attorney",
    heading: "Selling under a durable power of attorney",
    paras: [
      "A properly prepared durable power of attorney can allow an agent to manage and sell real estate on behalf of a homeowner who becomes incapacitated.",
      "However, the authority must be established by the document itself.",
      "Under Washington law, a power of attorney generally terminates upon incapacity unless its wording provides for the authority to continue.",
      "The document must also authorize the agent to act concerning real property.",
      "Before listing a home, an agent should have an attorney and the title or escrow company review the power of attorney.",
      "Washington law generally requires an acknowledged power of attorney to be accepted, or a certification or translation requested, within seven business days, subject to statutory exceptions.",
      "When multiple agents have been appointed, the document should also be reviewed to determine whether they must act jointly.",
      "For additional information, see [Power of Attorney: More Than a Signature](/power-of-attorney)."
    ],
    cites: [SRC.durable, SRC.coAgents, SRC.acceptance, SRC.realProperty],
  },
  {
    id: "trust",
    heading: "What if the home is held in a living trust?",
    paras: [
      "If the property has been transferred into a living trust, the trust agreement generally determines who has authority to manage or sell it.",
      "A successor trustee may be authorized to act when the original trustee becomes incapacitated, subject to the requirements and limitations established by the trust.",
      "The recorded deed should be examined to confirm how ownership is held.",
      "A certification of trust may help establish the trustee's authority during a real estate transaction."
    ],
    cites: [SRC.trustCert],
  },
  {
    id: "no-power-of-attorney",
    heading: "What happens if no power of attorney or trust exists?",
    paras: [
      "If a homeowner no longer has the necessary capacity to authorize a sale and no valid alternative authority exists, a court-appointed conservator may be required.",
      "In Washington State, a guardian generally handles personal and care-related matters, while a conservator manages financial affairs and property.",
      "A conservator generally must obtain specific court authorization before selling the homeowner's primary dwelling, subject to the applicable court order.",
      "Establishing a conservatorship can involve legal expenses, court proceedings and delays.",
      "This is another reason why planning ahead can be so important."
    ],
    cites: [SRC.conservator],
  },
  {
    id: "spouse",
    heading: "What if both parents own the home?",
    paras: [
      "The situation becomes more complicated when the property is jointly owned or when one spouse remains capable of making decisions and the other does not.",
      "Washington's community property laws generally require both spouses to participate in the conveyance of community real estate, either personally or through appropriate legal authority.",
      "Additionally, selling a home in which one spouse continues to live may have significant financial, housing and Medicaid implications.",
      "Legal guidance should be obtained before proceeding."
    ],
    cites: [SRC.community],
  },
  {
    id: "financial-interests",
    heading: "Protecting an elderly homeowner's financial interests",
    paras: [
      "While performing a residential appraisal, I encountered a situation involving an elderly widow who had agreed to sell her home privately.",
      "After reviewing the purchase agreement and evaluating the property, it became apparent to me that the agreed sale price was considerably below what I believed the property was worth.",
      "I estimated the difference to be approximately 25%.",
      "When I brought this to the homeowner's attention, she told me that her daughter had expressed similar concerns.",
      "Her daughter was not opposed to her mother selling the home. She was concerned that her mother was not receiving a fair price.",
      "The property had never been listed on the open market, and the widow ultimately proceeded with the sale.",
      "I have often thought about that situation.",
      "A homeowner may willingly accept a lower price for reasons that are important to them, including convenience, certainty or avoiding the process of preparing and marketing a home.",
      "Nevertheless, it is important that the homeowner understands what may be sacrificed financially in exchange for that convenience.",
      "### What could a 25% difference mean?",
      "Consider the following hypothetical example:",
      "| Sale scenario | Amount |\n| --- | ---: |\n| Estimated market value of the home | $600,000 |\n| Sale price at 25% below market value | $450,000 |\n| Difference in gross sale price | **$150,000** |",
      "If care expenses were $8,000 per month, that $150,000 difference alone would represent approximately 19 months of care costs.",
      "This is a simplified illustration that does not account for selling expenses, taxes, other income or future increases in the cost of care.",
      "It does, however, demonstrate why understanding a property's value can be so important when the proceeds are intended to support someone for the remainder of their life."
    ],
    cites: [],
  },
  {
    id: "quick-sale",
    heading: "Selling quickly versus selling wisely",
    paras: [
      "One of the things I have observed in working with families is that many are understandably interested in selling a property as quickly as possible.",
      "They may be overwhelmed with other responsibilities, unable to afford repairs or simply emotionally exhausted.",
      "They may not have the time or energy to take on another significant responsibility.",
      "These circumstances help explain why real estate investors, wholesalers and house flippers are able to acquire properties that might otherwise sell for more on the open market.",
      "Such transactions can serve a legitimate purpose. A quick, as-is sale may be the most appropriate option in certain circumstances.",
      "The concern arises when a homeowner or their family accepts an offer without understanding the property's market value, the alternatives available or the trade-offs involved.",
      "A quick sale should be an informed decision rather than the result of feeling that there is no other choice.",
      "See [Selling an Inherited House: A Licensed Broker, a Wholesaler, or a Flipper?](/guides/sell-inherited-house-broker-wholesaler-flipper)."
    ],
    cites: [],
  },
  {
    id: "maintenance",
    heading: "Understanding the impact of deferred maintenance",
    paras: [
      "A home that has experienced years of deferred maintenance may receive substantially different offers than a comparable home that has been well maintained.",
      "Some common issues include:",
      "- Roofing deterioration.\n- Overgrown landscaping.\n- Exterior painting and siding problems.\n- Damaged flooring and carpeting.\n- Plumbing and electrical issues.\n- Excessive clutter.\n- Moisture problems and unpleasant odors.\n- Outdated or damaged kitchens and bathrooms.",
      "As both a broker and an appraiser, I can help families understand how these conditions may influence what buyers are willing to pay.",
      "Not every repair or improvement will generate enough additional sale proceeds to justify its expense.",
      "The goal is to compare the property's estimated value in its present condition with its potential value after selected improvements, taking into consideration the costs, time and risks involved.",
      "Sometimes relatively modest improvements can make a property more marketable. Other times, selling as-is is the most practical decision.",
      "Every property and family situation is different."
    ],
    cites: [],
  },
  {
    id: "unpaid-bills",
    heading: "When important bills go unpaid",
    paras: [
      "One concern families may overlook is whether an aging parent is continuing to meet the financial obligations associated with homeownership.",
      "As cognitive abilities decline, homeowners may forget to open their mail, overlook payment deadlines, misplace bills or believe they have already paid them.",
      "In my experience, some of these obligations go unattended unless a family member recognizes the problem and steps in.",
      "Among the expenses that should receive particular attention are:",
      "- Property taxes.\n- Homeowners insurance premiums.\n- Mortgage payments.\n- Homeowners association dues.\n- Water, electricity and heating bills.\n- Home maintenance and necessary repairs.",
      "The consequences can be considerable.",
      "Unpaid property taxes can eventually lead to foreclosure. Lapsed insurance coverage may leave the homeowner financially exposed to fire, water damage or other losses. Missed mortgage payments can result in additional fees and potentially foreclosure.",
      "These risks continue even after the homeowner moves into assisted living, memory care or an Adult Family Home.",
      "When a property becomes vacant or unoccupied for an extended period, the insurance provider should also be contacted to determine whether existing coverage remains appropriate.",
      "Families should not assume that because a parent has successfully managed their finances for decades, they are still able to do so.",
      "With the parent's consent or appropriate legal authority, reviewing recurring expenses, confirming that payments are current and establishing a system for monitoring future obligations can help protect what may be the homeowner's most valuable financial asset.",
      "**The deterioration of a home's financial condition may be less visible than its physical deterioration, but the consequences can be equally devastating.**"
    ],
    cites: [SRC.foreclosure],
  },
  {
    id: "dignity",
    heading: "Helping homeowners maintain their dignity",
    paras: [
      "Over the years, I have encountered homeowners who felt uncomfortable or embarrassed allowing someone into their home because of its condition.",
      "I understand why.",
      "A person who once took great pride in their home may no longer have the physical ability, energy or financial resources to maintain it.",
      "When homeowners express these concerns, I try to reassure them that there is nothing to be ashamed of.",
      "I may explain that although their home could use some attention, prospective buyers will often look beyond the things that concern them most.",
      "An elderly homeowner should never be made to feel that the condition of their home somehow diminishes their worth as a person.",
      "These conversations require patience, understanding and respect."
    ],
    cites: [],
  },
  {
    id: "agent-duties",
    heading: "Whose money is it?",
    paras: [
      "When adult children become involved in managing a parent's property, it is important to remember that the home and its proceeds belong to the parent.",
      "Decisions should be based on the parent's wishes, needs and interests rather than the potential inheritance of other family members.",
      "An agent acting under a power of attorney must remain within the authority granted, act in good faith and respect the homeowner's known reasonable expectations or otherwise act in their best interest.",
      "Agents should maintain appropriate financial records and obtain legal guidance before entering transactions that may create conflicts of interest.",
      "Selling a home to a family member at a reduced price, gifting property or changing ownership can create significant legal, tax and Medicaid consequences."
    ],
    cites: [SRC.duties, SRC.express],
  },
  {
    id: "future-care",
    heading: "Preparing financially for future care",
    paras: [
      "One of the most valuable conversations families can have is about the relationship between the value of a parent's home and the potential cost of future care.",
      "Unfortunately, these conversations are frequently postponed because they are uncomfortable.",
      "Understanding the following can help families plan ahead:",
      "- The property's current market value.\n- Outstanding mortgage balances and other liens.\n- Anticipated selling expenses.\n- The cost of preparing the property for sale.\n- Retirement income and other financial resources.\n- Estimated monthly care expenses.\n- Potential increases in care costs as needs change.",
      "The estimated net proceeds from a sale, rather than the gross selling price, should be used when planning how long those resources may last.",
      "The free [Cost of Care Calculators](/cost-of-care-calculator) available through Real Property Planning provide families with a starting point for exploring these expenses."
    ],
    cites: [],
  },
  {
    id: "before-listing",
    heading: "Consider Medicaid and taxes before selling",
    paras: [
      "Selling a parent's home may affect eligibility for Washington's Apple Health long-term care programs.",
      "A primary residence may qualify for an exclusion from countable assets under certain circumstances, subject to applicable rules, equity limits and exceptions.",
      "Once sold, the proceeds may become countable resources, although exceptions may apply.",
      "Below-market sales or gifts can also result in a Medicaid eligibility penalty.",
      "Additional tax considerations may include:",
      "- The federal primary residence capital gains exclusion, which can exclude up to $250,000 of qualifying gain for an individual or $500,000 for qualifying married couples filing jointly.\n- Special residence rules for individuals who become unable to care for themselves and move into qualifying licensed care facilities.\n- The potential adjustment of a property's tax basis when it is inherited, generally to its fair market value at the owner's death, subject to exceptions.",
      "The financial and care needs of the homeowner should remain central to these decisions. Potential tax advantages for future heirs should not take precedence over the homeowner's present welfare.",
      "An elder law attorney and CPA can help determine the consequences of a proposed sale.",
      "### Related resources",
      "- [Medicaid and the Family Home in Washington State](/long-term-care/medicaid-and-the-family-home)\n- [Washington Medicaid Property Exclusions — WAC 182-512-0350](https://app.leg.wa.gov/WAC/default.aspx?cite=182-512-0350)\n- [Washington Medicaid Home Equity Rules — WAC 182-513-1350](https://app.leg.wa.gov/WAC/default.aspx?cite=182-513-1350)\n- [Washington Medicaid Asset Transfer Rules — WAC 182-513-1363](https://app.leg.wa.gov/WAC/default.aspx?cite=182-513-1363)\n- [IRS Publication 523 — Selling Your Home](https://www.irs.gov/publications/p523)\n- [IRS Publication 551 — Basis of Assets](https://www.irs.gov/publications/p551)"
    ],
    cites: [SRC.exclusion, SRC.stepUp],
  },
  {
    id: "conversations",
    heading: "Conversations worth having while there is still time",
    paras: [
      "Rather than waiting until a crisis occurs, consider asking your parents questions such as:",
      "- How do you envision your life if you can no longer live independently?\n- Would you prefer to remain in your home with assistance for as long as possible?\n- What type of living arrangement would you consider if staying at home became impractical?\n- Who would you trust to manage your affairs?\n- What would you want to happen to your home?\n- Have you established the legal documents necessary to carry out your wishes?\n- How would you like the proceeds from selling your home to be used?",
      "These conversations can be uncomfortable for everyone involved.",
      "But they should begin with listening rather than telling parents what to do."
    ],
    cites: [],
  },
];

export const SPHD_CHECKLIST: string[] = [
  "Discuss the homeowner's wishes and available housing alternatives.",
  "Confirm ownership and the legal authority to sell.",
  "Locate any powers of attorney, trusts and other relevant legal documents.",
  "Obtain legal or medical guidance if decision-making capacity is uncertain.",
  "Establish the property's current market value.",
  "Evaluate the costs and potential benefits of repairs or improvements.",
  "Identify the property's ongoing expenses.",
  "Confirm that property taxes, homeowners insurance, mortgage payments and other recurring expenses are current.",
  "Establish who will monitor and pay these expenses if the homeowner becomes unable to manage them.",
  "Review insurance coverage if the property becomes vacant or unoccupied.",
  "Estimate net sale proceeds and future care costs.",
  "Consult an elder law attorney and CPA about Medicaid and tax implications.",
  "Maintain records of financial decisions and keep the proceeds appropriately accounted for on the homeowner's behalf."
];

export const SPHD_FAQS = [
  {
    "question": "Can I sell my mother's house if she has dementia?",
    "answer": "Yes, provided she has the necessary legal capacity to authorize the sale or someone else has valid legal authority to act on her behalf."
  },
  {
    "question": "Does having a power of attorney automatically allow me to sell my parent's house?",
    "answer": "No. The document must grant appropriate real estate authority and, if the parent is incapacitated, must be durable and otherwise effective."
  },
  {
    "question": "Can a family member purchase the home?",
    "answer": "Potentially, but transactions involving family members can create conflicts of interest, particularly when the buyer is also acting as the homeowner's agent. Independent valuation and legal review are important."
  },
  {
    "question": "Does my parent have to sell their home to qualify for Medicaid?",
    "answer": "Not necessarily. Washington has rules allowing certain homes to be excluded from countable resources. Eligibility depends on individual circumstances."
  },
  {
    "question": "Should the home be sold as-is or repaired before selling?",
    "answer": "The decision depends on the property's condition, estimated market value, improvement costs, available funds, timing and the needs of the homeowner."
  },
  {
    "question": "What happens if my parent stops paying property taxes or homeowners insurance?",
    "answer": "The property may be exposed to serious financial risks, including tax foreclosure or loss of insurance coverage. With the appropriate consent or legal authority, family members should establish whether payments are current and arrange for ongoing oversight."
  }
];

export const SPHD_FINAL = [
  "Parents who have worked hard throughout their lives to purchase and maintain a home deserve to have their wishes respected.",
  "That does not mean difficult decisions can always be avoided.",
  "It means that those decisions should be made with an understanding of what the home represents, the financial resources it may provide and the dignity of the person who owns it.",
  "If there is one piece of advice I would give families, it is this:",
  "**Have the conversation early. Ask your parents how they envision their lives when they reach a point where they can no longer live independently.**",
  "The purpose of that conversation should not be to take control of their lives.",
  "It should be to understand their wishes while they are still able to express them, and to prepare to honor those wishes when the time comes."
];

export const SPHD_DISCLAIMER = "This article is provided for educational purposes and reflects the author's personal and professional experiences. It does not constitute legal, tax, medical or financial advice. Consult qualified professionals regarding individual circumstances.";

/** Plain text for the fallback prerender; full HTML is rendered from the same content. */
const plain = (md: string) => md.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").replace(/^### /gm, "").replace(/^\|[ |:-]+\|$/gm, "").replace(/\|/g, " ").replace(/\n/g, " ");

export const SPHD_PRERENDER_SECTIONS: string[] = [
  ...SPHD_SECTIONS.map((s) => `${s.heading} — ${s.paras.map(plain).join(" ")}${s.cites.length ? ` (${s.cites.map((c) => c.label).join("; ")})` : ""}`),
  `A checklist before selling a parent's home — ${SPHD_CHECKLIST.join(" ")}`,
  `Final thoughts — ${SPHD_FINAL.map(plain).join(" ")}`,
  SPHD_DISCLAIMER,
];
