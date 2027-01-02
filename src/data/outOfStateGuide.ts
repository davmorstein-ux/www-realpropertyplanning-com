/** Owner-approved personal revision, January 1, 2027. Shared with the prerender. */
interface OutOfStateSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  emphasis?: string;
  closing?: string[];
}
export const OUT_OF_STATE_GUIDE: { title: string; subtitle: string; description: string; published: string; reviewed: string; opening: string[]; sections: OutOfStateSection[]; ctaTitle: string; ctaBody: string } = {
  "title": "Inheriting a Home in Washington When You Live Out of State",
  "subtitle": "Managing an inherited property from a distance.",
  "description": "Practical guidance for out-of-state executors and families managing an inherited Washington home: property condition, local market value, professional coordination and communication.",
  "published": "2026-03-27",
  "reviewed": "2027-01-01",
  "opening": [
    "Imagine receiving a phone call telling you that a family member has passed away and you are now responsible for a home in another state.",
    "Perhaps you haven't been inside the house in years. You don't know what condition it's in, what it's worth or even where to begin. Meanwhile, you have a home, a job and responsibilities of your own.",
    "I worked with a family from Idaho who found themselves in a similar situation. The woman's sister-in-law had been named executor in her will, and the family traveled to Washington to begin dealing with the property.",
    "They had little idea what awaited them.",
    "The house was filled with clutter. The flooring was heavily worn and stained, food residue had accumulated on the appliances, and the cat litter boxes had been neglected. Birds had even pecked a hole through the exterior siding and nested inside the walls.",
    "Selling the house was one thing. Getting it ready to sell was another.",
    "For someone who lives hundreds of miles away, where do you even begin? Who do you call? How do you know what the property is worth or whether spending money on repairs makes sense?",
    "These are the kinds of questions families often find themselves facing with little preparation.",
    "Helping families find answers to those questions is one of the reasons I created Real Property Planning."
  ],
  "sections": [
    {
      "heading": "Understand the Property Before Making Decisions",
      "paragraphs": [
        "When working with an out-of-state executor or property owner, some of my first questions are:"
      ],
      "bullets": [
        "Have you ever visited the property?",
        "When was the last time you saw it?",
        "How familiar are you with the local real estate market?",
        "Do you know the current condition of the home?"
      ],
      "closing": [
        "I often recommend an initial video walkthrough. Unlike a collection of photographs, a video tour can provide a better understanding of the home's layout, overall condition and surroundings.",
        "It also creates an opportunity to discuss potential concerns before making decisions about repairs, preparation or pricing.",
        "A video walkthrough, however, is not a substitute for a professional home inspection."
      ]
    },
    {
      "heading": "Understand the Local Real Estate Market",
      "paragraphs": [
        "One of the things out-of-state owners can easily overlook is how local market conditions and external influences affect a property's value and marketability.",
        "Two seemingly identical homes can have considerably different market values.",
        "Factors may include:"
      ],
      "bullets": [
        "Proximity to busy roads or commercial properties.",
        "Neighborhood characteristics.",
        "Property condition and deferred maintenance.",
        "Competing homes currently for sale.",
        "Local market trends and buyer demand."
      ],
      "closing": [
        "An online home value estimate may not adequately reflect these differences.",
        "A professional appraisal, home inspection and comparative market analysis (CMA) can provide a much more complete picture of the property and help establish realistic expectations."
      ]
    },
    {
      "heading": "Coordinating Services From a Distance",
      "paragraphs": [
        "Preparing an inherited home for sale often involves several independent professionals, including appraisers, home inspectors, contractors, estate liquidation specialists and cleaning services.",
        "Knowing which services are necessary, when to bring each professional into the process and how to coordinate their work can make a significant difference in both cost and efficiency.",
        "Every property presents different challenges. What makes sense for one home may be an unnecessary expense for another."
      ],
      "emphasis": "Before hiring service providers or committing money to repairs, I recommend having a conversation with a local real estate broker experienced in estate property sales.",
      "closing": [
        "Understanding the property, its condition and its market potential can help establish a clear direction and prevent costly mistakes. A Washington probate attorney can provide separate guidance regarding the executor's legal responsibilities and authority."
      ]
    },
    {
      "heading": "Communication Makes the Difference",
      "paragraphs": [
        "Managing a property from another state requires consistent communication.",
        "I typically schedule weekly calls with out-of-state clients and use Zoom when a more detailed discussion or visual presentation is helpful.",
        "Although much of the process can be managed remotely, I personally prefer to meet the owners or executors in person whenever possible. It provides an opportunity to get to know one another and establish a stronger working relationship.",
        "The process becomes more challenging when family members disagree, provide conflicting instructions or delay important decisions.",
        "Establishing clear communication and decision-making responsibilities early can help prevent these complications."
      ]
    },
    {
      "heading": "Before Booking Your Next Flight",
      "paragraphs": [
        "An out-of-state family may feel compelled to travel to Washington immediately to begin dealing with an inherited home.",
        "Before doing so, consider what can be accomplished locally.",
        "A preliminary video walkthrough and conversation with an experienced local real estate broker may help determine whether an immediate trip is necessary and what should be accomplished when the family does arrive.",
        "Distance does not have to prevent an executor or beneficiary from making informed decisions."
      ],
      "emphasis": "The goal is not simply to sell an inherited home. It is to understand the property, protect its value and make decisions with confidence, regardless of where the family lives."
    }
  ],
  "ctaTitle": "Have questions about an inherited home in Washington State?",
  "ctaBody": "A conversation with an experienced local real estate broker can help clarify your options before committing time, money or travel."
};
export const OUT_OF_STATE_PRERENDER = [ ...OUT_OF_STATE_GUIDE.sections.map((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? []), s.emphasis, ...(s.closing ?? [])].filter(Boolean).join(" ")), OUT_OF_STATE_GUIDE.ctaTitle + " " + OUT_OF_STATE_GUIDE.ctaBody ];
