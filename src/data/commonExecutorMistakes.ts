/** Owner-approved first-person revision, January 1, 2027. Used by the page and prerender. */
interface ExecutorMistakeSection {
  heading: string;
  paragraphs: string[];
  warning?: string;
  listIntro?: string;
  bullets?: { label?: string; text: string }[];
  closing?: string[];
  emphasis?: string;
}

export const EXECUTOR_MISTAKES: { title: string; subtitle: string; opening: string[]; sections: ExecutorMistakeSection[] } = {
  "title": "Common Executor Mistakes — and How to Avoid Them",
  "subtitle": "Protecting estate assets, preserving family relationships and honoring a loved one's wishes.",
  "opening": [
    "By the time I meet with an executor, they have typically consulted with an attorney and received guidance on their legal responsibilities. However, understanding those responsibilities and managing the practical decisions surrounding an inherited property are two different things.",
    "Executors often find themselves balancing family expectations, emotional attachments, financial considerations and the responsibilities of managing a home.",
    "The following are seven common mistakes worth avoiding."
  ],
  "sections": [
    {
      "heading": "1. Distributing Assets Too Soon",
      "paragraphs": [
        "Beneficiaries may be anxious to receive their inheritance, but distributing assets prematurely can create complications if outstanding debts, taxes or estate expenses have not been accounted for.",
        "Work with the estate attorney to determine when distributions are appropriate and what funds should be reserved."
      ]
    },
    {
      "heading": "2. Overlooking Creditor Claims",
      "paragraphs": [
        "Washington State provides a formal procedure for notifying creditors and establishing deadlines for certain claims against an estate.",
        "An estate attorney can explain whether to use this process, how it works and which obligations must be addressed before the estate is settled."
      ]
    },
    {
      "heading": "3. Making Property Decisions Without Understanding Its Value",
      "paragraphs": [
        "Before deciding whether to sell, retain or improve an inherited home, establish a reliable understanding of its condition and market value.",
        "I recommend considering four professional services:"
      ],
      "bullets": [
        {
          "label": "Appraisal",
          "text": "Establish the property's date-of-death value when needed, its current as-is market value, and how proposed improvements might affect its value."
        },
        {
          "label": "Home inspection",
          "text": "Identify existing problems and anticipated maintenance needs. An inspection can also provide greater confidence when selling the property as-is."
        },
        {
          "label": "Contractor estimates",
          "text": "Determine the realistic cost of repairs and improvements before committing estate funds."
        },
        {
          "label": "Comparative market analysis (CMA)",
          "text": "Have an experienced real estate broker evaluate comparable properties, current market conditions and an appropriate selling strategy."
        }
      ],
      "closing": [
        "Together, these provide a stronger foundation for determining whether investing in the property makes financial sense.",
        "Not every improvement will produce a return that justifies its cost."
      ]
    },
    {
      "heading": "4. Allowing the Property to Deteriorate",
      "paragraphs": [
        "One of the more common situations I encounter is a family getting stuck in a holding pattern. Weeks turn into months while decisions about the family home remain unresolved.",
        "The first signs of neglect are usually visible from the street. Grass becomes overgrown, shrubs go untrimmed, and the home begins to look abandoned.",
        "What concerns me more is what may be happening out of sight.",
        "Moss accumulates on the roof, gutters become clogged, windows may get broken, and small roof leaks can go unnoticed for months. In Western Washington's wet climate, a relatively inexpensive repair can develop into extensive water damage, mold and structural deterioration.",
        "An unoccupied house showing visible signs of neglect may also attract vandalism, theft and unauthorized entry."
      ],
      "warning": "The longer a property sits unattended, the greater the risk of preventable damage and lost estate value.",
      "listIntro": "Until a decision is made about the property:",
      "bullets": [
        {
          "text": "Arrange regular interior and exterior inspections."
        },
        {
          "text": "Maintain the lawn and landscaping."
        },
        {
          "text": "Keep the roof, gutters and drainage systems maintained."
        },
        {
          "text": "Address leaks and necessary repairs promptly."
        },
        {
          "text": "Confirm appropriate insurance coverage for an unoccupied home."
        },
        {
          "text": "Keep the property secure."
        }
      ],
      "closing": [
        "Families may need time to decide what to do with an inherited home, but protecting it should begin immediately."
      ],
      "emphasis": "Preserving the property's value is one of the most practical ways an executor can protect the beneficiaries' inheritance."
    },
    {
      "heading": "5. Allowing Emotions and Family Disagreements to Drive Decisions",
      "paragraphs": [
        "It is understandable that someone who grew up in a family home would have a sentimental attachment to it. Selling that home can feel like losing another connection to a parent.",
        "However, retaining a property also means accepting the financial and ongoing responsibilities of ownership.",
        "I have witnessed family disputes become so costly that attorney fees consumed the net proceeds from an estate property sale.",
        "Whenever possible, keep family members informed, establish common goals and make decisions based on reliable information rather than emotions. The executor must act within the authority established by the will, the law and any applicable court orders.",
        "Above all, remember whose wishes the estate is intended to fulfill."
      ]
    },
    {
      "heading": "6. Waiting Too Long to Seek Professional Guidance",
      "paragraphs": [
        "An executor is not expected to be an expert in law, accounting, property valuation, construction or real estate.",
        "Knowing when to involve qualified professionals can prevent costly mistakes and provide greater confidence when making important decisions.",
        "Seeking guidance early is often more productive than trying to resolve problems after they arise."
      ]
    },
    {
      "heading": "7. Mixing Personal and Estate Finances",
      "paragraphs": [
        "Maintain clear, separate estate financial records and document expenses associated with maintaining, repairing and selling estate property.",
        "Good recordkeeping promotes transparency, supports accountability and helps prevent misunderstandings among beneficiaries."
      ]
    },
    {
      "heading": "Final Thoughts",
      "paragraphs": [
        "Serving as an executor is both a responsibility and a position of trust.",
        "When an estate includes real estate, the goal should be to protect the property, understand its value and make informed decisions that serve the interests of the estate.",
        "Acknowledge the emotional connection to the property, but allow facts, professional guidance and sound judgment to guide financial decisions. Encourage cooperation among family members and, most importantly, honor the wishes of the person who entrusted the executor with this responsibility."
      ]
    }
  ]
};

export const EXECUTOR_MISTAKES_PRERENDER = EXECUTOR_MISTAKES.sections.map((s) => [s.heading, ...s.paragraphs, s.warning, s.listIntro, ...(s.bullets ?? []).map((b) => b.label ? `${b.label}: ${b.text}` : b.text), ...(s.closing ?? []), s.emphasis].filter(Boolean).join(" "));
