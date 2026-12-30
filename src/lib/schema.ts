import { FEATURED_BROKER, FEATURED_APPRAISER, SAME_PERSON, FEATURED_BROKER_IS_FOUNDER, brokerageAttribution, appraisalAttribution } from "../data/featuredProfessionals";
const SITE_URL = "https://realpropertyplanning.com";
const LOGO_URL = `${SITE_URL}/logo.webp`;
const BUSINESS_NAME = "Real Property Planning";

export const areaServed = [
  { "@type": "State", name: "Washington" },
  { "@type": "AdministrativeArea", name: "King County", containedInPlace: { "@type": "State", name: "Washington" } },
  {
    "@type": "AdministrativeArea",
    name: "Snohomish County",
    containedInPlace: { "@type": "State", name: "Washington" },
  },
  { "@type": "AdministrativeArea", name: "Pierce County", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "AdministrativeArea", name: "Kitsap County", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "AdministrativeArea", name: "Skagit County", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "Place", name: "Western Washington" },
  { "@type": "Place", name: "Puget Sound region, Washington" },
  { "@type": "City", name: "Seattle", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Bellevue", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Kirkland", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Redmond", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Bothell", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Woodinville", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Issaquah", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Sammamish", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Mercer Island", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Shoreline", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Renton", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Everett", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Edmonds", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Lynnwood", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Mukilteo", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Mill Creek", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Marysville", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Tacoma", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Puyallup", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Gig Harbor", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Lakewood", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Bremerton", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Silverdale", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Poulsbo", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Bainbridge Island", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Port Orchard", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Mount Vernon", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Burlington", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "Anacortes", containedInPlace: { "@type": "State", name: "Washington" } },
  { "@type": "City", name: "La Conner", containedInPlace: { "@type": "State", name: "Washington" } },
];

/**
 * Person schema for the featured licensed professional. Name, brokerage, firm
 * and license numbers come from src/data/featuredProfessionals.ts — the one
 * place they are defined — so this stays true when the featured person changes.
 */
export const featuredProfessionalPerson = {
  "@type": "Person",
  "@id": `${SITE_URL}/#featured-broker`,
  // Was "Real Property Planning" — a Person entity carrying the company name.
  // Search engines had no correctly-named person for the licensed work.
  name: FEATURED_BROKER.name,
  jobTitle: SAME_PERSON
    ? "Licensed Real Estate Broker & Certified Residential Appraiser"
    : "Licensed Real Estate Broker",
  url: `${SITE_URL}/realtor`,
  // The featured broker is not employed by the hub; licensed work is done
  // through the brokerage and the appraisal firm below. The hub is listed as
  // an affiliation ("featured professional"), and founderOf only while the
  // featured broker is in fact the founder.
  ...(FEATURED_BROKER_IS_FOUNDER
    ? { founderOf: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: BUSINESS_NAME } }
    : {}),
  sameAs: FEATURED_BROKER.zillowProfileUrl ? [FEATURED_BROKER.zillowProfileUrl] : [],
  affiliation: [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS_NAME,
      url: SITE_URL,
      description: "Featured real estate broker on Real Property Planning, a free educational hub. The hub holds no licenses and provides no brokerage or appraisal services.",
    },
    {
      "@type": "Organization",
      name: FEATURED_BROKER.brokerage,
      url: FEATURED_BROKER.brokerageUrl,
      ...(FEATURED_BROKER.officeAddress
        ? {
            address: {
              "@type": "PostalAddress",
              ...FEATURED_BROKER.officeAddress,
              addressCountry: "US",
            },
          }
        : {}),
      description: `License broker only — ${FEATURED_BROKER.name}'s Washington State real estate license is held under ${FEATURED_BROKER.brokerage}. ${FEATURED_BROKER.brokerage} is not an owner, partner, or affiliate of Real Property Planning.`,
    },
    {
      "@type": "Organization",
      name: FEATURED_APPRAISER.firm,
      description: `An independent Washington State certified residential appraisal practice. ${FEATURED_APPRAISER.firm} is separate from Real Property Planning and from ${FEATURED_BROKER.brokerage}.`,
    },
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `Washington State Real Estate Broker License (held under ${FEATURED_BROKER.brokerage})`,
      recognizedBy: { "@type": "Organization", name: "Washington State Department of Licensing" },
      identifier: FEATURED_BROKER.licenseNumber,
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name: `Washington State Certified Residential Appraiser (${FEATURED_APPRAISER.firm})`,
      recognizedBy: { "@type": "Organization", name: "Washington State Department of Licensing" },
      identifier: FEATURED_APPRAISER.licenseNumber,
    },
  ],
  memberOf: [
    {
      "@type": "Organization",
      name: "Aging Life Care Association (Corporate Partner)",
      url: "https://www.aginglifecare.org",
    },
    { "@type": "Organization", name: "National Association of Senior Advocates", url: "https://www.naosa.org" },
    {
      "@type": "Organization",
      name: "National Association of Estate Planners & Councils",
      url: "https://www.naepc.org",
    },
    { "@type": "Organization", name: "National Association of Realtors", url: "https://www.nar.realtor" },
  ],
  knowsAbout: [
    "Probate real estate",
    "Estate property sales",
    "Senior housing transitions",
    "Inherited property",
    "Residential real estate appraisal",
    "Trust-owned real estate",
    "Fiduciary property coordination",
    "Estate appraisals",
    "Date of death valuations",
    "Out-of-state executor coordination",
    "Senior downsizing",
    "Adult family homes",
    "Assisted living transitions",
    "Washington State probate law",
    "Puget Sound real estate market",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Woodinville",
    addressRegion: "WA",
    addressCountry: "US",
  },
};

/**
 * Compact author node for Article schema on guide pages.
 *
 * Guides previously named the Organization as author. That was honest about
 * the hub's role but threw away the strongest credibility signal the site has:
 * a named, state-licensed author. This carries the credentials and points at
 * the full Person node by @id so engines can merge the two. Publisher stays
 * the Organization — publishing is the hub's function; expertise is David's.
 */
export const articleAuthor = {
  "@type": "Person",
  "@id": `${SITE_URL}/#featured-broker`,
  name: FEATURED_BROKER.name,
  jobTitle: SAME_PERSON
    ? "Washington State Licensed Real Estate Broker and Certified Residential Appraiser"
    : "Washington State Licensed Real Estate Broker",
  url: `${SITE_URL}/realtor`,
  affiliation: { "@id": `${SITE_URL}/#organization` },
  hasCredential: featuredProfessionalPerson.hasCredential,
  knowsAbout: [
    "Adult family homes",
    "Adult family home real estate transactions",
    "Washington State DSHS adult family home licensing",
    "Residential real estate appraisal",
    "Probate real estate",
    "Senior housing transitions",
  ],
};

export const articlePublisher = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: BUSINESS_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: LOGO_URL },
};

/** Service schema — reusable for each core service */
export const serviceSchemas = [
  {
    "@type": "Service",
    "@id": `${SITE_URL}/#service-probate-sales`,
    name: "Probate Real Estate Sales",
    description:
      "Full-service real estate guidance for executors, trustees, and families selling estate property during probate in Washington State. Includes property assessment, condition-based pricing, preparation coordination, listing, and sale management.",
    provider: { "@id": `${SITE_URL}/#featured-broker` },
    areaServed: areaServed,
    url: `${SITE_URL}/probate-estate-sales`,
    serviceType: "Probate Real Estate",
  },
  {
    "@type": "Service",
    "@id": `${SITE_URL}/#service-estate-appraisals`,
    name: "Estate & Probate Appraisals",
    description:
      "Washington State Certified Residential Appraiser providing defensible valuations for probate, trust administration, estate settlements, date of death valuations, and financial planning purposes throughout Washington State.",
    provider: { "@id": `${SITE_URL}/#featured-broker` },
    areaServed: areaServed,
    url: `${SITE_URL}/real-estate-appraiser`,
    serviceType: "Real Estate Appraisal",
  },
  {
    "@type": "Service",
    "@id": `${SITE_URL}/#service-senior-transitions`,
    name: "Senior Housing Transitions",
    description:
      "Patient, coordinated real estate guidance for seniors and families navigating the sale of a longtime home — whether moving to assisted living, downsizing, or relocating closer to family. Includes coordination with senior move managers, care teams, and advisors throughout Washington State.",
    provider: { "@id": `${SITE_URL}/#featured-broker` },
    areaServed: areaServed,
    url: `${SITE_URL}/senior-move-managers`,
    serviceType: "Senior Real Estate Transition",
  },
  {
    "@type": "Service",
    "@id": `${SITE_URL}/#service-inherited-property`,
    name: "Inherited Home Sales",
    description:
      "Comprehensive real estate guidance for families and executors selling inherited property in Washington State. Includes honest condition assessment, condition-based pricing, cleanout coordination, and full sale management.",
    provider: { "@id": `${SITE_URL}/#featured-broker` },
    areaServed: areaServed,
    url: `${SITE_URL}/executors`,
    serviceType: "Inherited Property Sales",
  },
];

/** The website itself, published by the hub Organization. */
export const websiteNode = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BUSINESS_NAME,
  description:
    "A free educational hub and directory for probate real estate, inherited property, senior housing transitions and adult family homes in Washington State.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: ["en", "es", "ro", "ti", "tl", "vi", "zh-CN", "zh-TW"],
  isAccessibleForFree: true,
};

export const hubOrganizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // Was ["RealEstateAgent", "LocalBusiness"], then ["Organization",
      // "LocalBusiness"]. Both told search engines the hub is a business that
      // provides services. Since Sept 27, 2026 (owner's decision after an
      // outside audit) it is a plain Organization, published alongside a
      // WebSite node. The featured broker's Person node and the Service nodes
      // live only on his own profile pages (featuredProfessionalProfileSchema).
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS_NAME,
      alternateName: "Real Property Planning — Washington Probate, Estate & Senior Transition Hub",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
        width: 400,
        height: 400,
      },
      image: LOGO_URL,
      description:
        `Real Property Planning is Washington State's independent, free educational hub for probate real estate, inherited property, estate valuation, and senior housing transitions, for families, executors, attorneys, and the professionals who serve them. The hub holds no licenses; ${brokerageAttribution} ${appraisalAttribution}`,
      telephone: "(206) 900-3015",
      email: "info@realpropertyplanning.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "PO Box 1462",
        addressLocality: "Woodinville",
        addressRegion: "WA",
        postalCode: "98072",
        addressCountry: "US",
      },
      // No office: the PO Box is where mail for the site goes. 1455 NW Leary
      // Way is the featured broker's brokerage office (eXp Realty), so it sits
      // on the brokerage below, not on the hub (David, Oct 21, 2026).
      areaServed: areaServed,
      // No founder/employee here: the featured broker is a Person node in the
      // graph, affiliated with the hub, not staff. No hasOfferCatalog: the hub
      // sells nothing; the Service nodes below name the Person as provider.
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "(206) 900-3015",
        email: "info@realpropertyplanning.com",
        contactType: "general inquiries",
        areaServed: "US-WA",
        availableLanguage: "English",
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "08:00",
          closes: "20:00",
        },
      },
      memberOf: [
        {
          "@type": "Organization",
          name: "Aging Life Care Association",
          url: "https://www.aginglifecare.org",
        },
        {
          "@type": "Organization",
          name: "National Association of Senior Advocates",
          url: "https://www.naosa.org",
        },
        {
          "@type": "Organization",
          name: "National Association of Estate Planners & Councils",
          url: "https://www.naepc.org",
        },
      ],
      knowsAbout: [
        "Probate real estate Washington State",
        "Inherited property sales",
        "Estate appraisals",
        "Senior housing transitions",
        "Executor real estate guidance",
        "Trust-owned real estate",
        "Date of death valuations",
        "Senior downsizing Puget Sound",
        "Out-of-state executor coordination",
        "Estate property preparation",
        "Condition-based pricing",
        "Probate sales King County",
        "Probate sales Snohomish County",
        "Probate sales Pierce County",
        "Probate sales Kitsap County",
        "Probate sales Skagit County",
      ],
      isAccessibleForFree: true,
    },
    websiteNode,
  ],
};

/**
 * The featured broker's own structured data: the Person and the services he
 * provides through his own practice. Used ONLY on his profile pages
 * (/realtor, /real-estate-appraiser), never site-wide, so no hub page tells
 * search engines that Real Property Planning provides these services.
 */
export const featuredProfessionalProfileSchema = (serviceIds: string[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    featuredProfessionalPerson,
    ...serviceSchemas.filter((s) => serviceIds.some((id) => s["@id"].endsWith(`#service-${id}`))),
  ],
});

/** Organization schema — positions Real Property Planning as a hub/ecosystem, not centered on any individual */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#hub-organization`,
  name: BUSINESS_NAME,
  alternateName: "Real Property Planning Resource Hub",
  description:
    "Real Property Planning is Washington State's independent resource hub for probate real estate, inherited home sales, senior transitions, and estate guidance. It publishes reference material and maintains a directory of independent professionals; it does not itself provide legal, tax, financial, or care services.",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: LOGO_URL,
    width: 400,
    height: 400,
  },
  image: LOGO_URL,
  telephone: "(206) 900-3015",
  email: "info@realpropertyplanning.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "PO Box 1462",
    addressLocality: "Woodinville",
    addressRegion: "WA",
    postalCode: "98072",
    addressCountry: "US",
  },
  areaServed: { "@type": "State", name: "Washington" },
  knowsAbout: [
    "Probate real estate",
    "Estate sales",
    "Senior transitions",
    "Inherited property",
    "Real estate appraisal",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "(206) 900-3015",
    email: "info@realpropertyplanning.com",
    contactType: "general inquiries",
    areaServed: "US-WA",
    availableLanguage: "English",
  },
};

const publisher = {
  "@type": "Organization",
  name: BUSINESS_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: LOGO_URL },
};

export function articleSchema({
  headline,
  description,
  url,
  image,
  datePublished,
  dateModified,
  about,
}: {
  headline: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  about?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: `${SITE_URL}${url}`,
    ...(image ? { image } : {}),
    author: featuredProfessionalPerson,
    publisher,
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    ...(about && about.length > 0
      ? {
          about: about.map((topic) => ({
            "@type": "Thing",
            name: topic,
          })),
        }
      : {}),
    inLanguage: "en-US",
    isAccessibleForFree: true,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${url}`,
    },
  };
}

/** Breadcrumb schema — use on inner pages */
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

/**
 * County page schema. Was a RealEstateAgent named "Real Property Planning —
 * <County>" with the featured broker as employee, i.e. a branch office of a
 * brokerage. It is a page of the hub about that county; the featured broker
 * is mentioned, not employed.
 */
export function countyPageSchema(countyName: string, url: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${countyName} — Probate, Estate & Senior Transition Guide`,
    url: `${SITE_URL}${url}`,
    description,
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: {
      "@type": "AdministrativeArea",
      name: countyName,
      containedInPlace: { "@type": "State", name: "Washington" },
    },
    mentions: { "@id": `${SITE_URL}/#featured-broker` },
  };
}

/** FAQ schema — reusable for any page with FAQs */
export function faqSchema(questions: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}

/** Homepage FAQ schema */
export const homepageFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a probate real estate agent?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A probate real estate agent specializes in selling homes that are part of a deceased person's estate. They understand the legal requirements, court timelines, and family sensitivities involved — and work alongside attorneys and executors to get the property sold properly.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need a special agent to sell an inherited home in Washington State?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not legally required, but strongly recommended. Probate sales have specific legal steps, documentation requirements, and timelines. An agent with probate experience — especially one who is also a certified appraiser — can save families significant time, money, and stress.",
      },
    },
    {
      "@type": "Question",
      name: "What is a senior transition specialist?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A senior transition specialist is a real estate professional trained to support older adults and their families when it's time to move from a longtime home. They coordinate the process thoughtfully — from decluttering and downsizing support to finding appropriate housing and selling the home.",
      },
    },
    {
      "@type": "Question",
      name: "What is an estate appraisal and why does it matter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An estate appraisal is a certified valuation of a property at the time of the owner's death. It's used to set a fair listing price, satisfy court requirements in probate, calculate estate taxes, and ensure heirs are treated fairly. Courts and the IRS have specific requirements — a certified appraiser ensures your appraisal holds up.",
      },
    },
    {
      "@type": "Question",
      name: "How is Real Property Planning different from a regular real estate agent?",
      acceptedAnswer: {
        "@type": "Answer",
        text: SAME_PERSON
          ? `Real Property Planning is a free educational site, not a real estate practice. The broker it features brings two credentials most real estate practices don't combine: a licensed real estate broker and a Washington State Certified Residential Appraiser. That means properties can be valued with professional appraisal standards and sold with integrated guidance.`
          : `Real Property Planning is a free educational site, not a real estate practice. It lists ${FEATURED_BROKER.role}, a licensed real estate broker, and ${FEATURED_APPRAISER.role}, a Washington State Certified Residential Appraiser, whom you contact directly.`,
      },
    },
    {
      "@type": "Question",
      name: "What areas does Real Property Planning cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Real Property Planning's guides cover all of Washington State, and its featured broker and appraiser work statewide.",
      },
    },
    {
      "@type": "Question",
      name: "How do I get started?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Start with the free guides. To talk with ${FEATURED_BROKER.role}, call ${FEATURED_BROKER.phone}; questions about the site go to info@realpropertyplanning.com. It is a practical conversation about your situation.`,
      },
    },
    {
      "@type": "Question",
      name: `Can ${FEATURED_BROKER.role} help out-of-state executors?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: `Yes — this is one of the most common situations ${FEATURED_BROKER.name} works with. ${FEATURED_BROKER.pronoun.Subject} manages the full property process locally, including assessment, cleanout coordination, repairs, listing, and sale, with regular updates so out-of-state executors never need to be present for every step.`,
      },
    },
    {
      "@type": "Question",
      name: "What professional organizations is Real Property Planning affiliated with?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Real Property Planning is a Corporate Partner of the Aging Life Care Association (ALCA), a recognized member of the National Association of Senior Advocates, and a member of the National Association of Estate Planners & Councils.",
      },
    },
    {
      "@type": "Question",
      name: `Is there a cost to consult with ${FEATURED_BROKER.role}?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: `Real Property Planning's guides are free. An initial consultation with ${FEATURED_BROKER.role} is free. Call ${FEATURED_BROKER.phone} to get started.`,
      },
    },
  ],
};

/**
 * Structured data for a single Adult Family Home listing, using Google's
 * documented RealEstateListing type so individual AFH properties are
 * eligible for real-estate-specific rich results, not just generic
 * webpage results.
 *
 * Listings with an undisclosed street address ("Address Upon Request")
 * omit the streetAddress field rather than emitting a literal,
 * non-address string as structured data — city/state/price/etc. are
 * still included.
 */
export function realEstateListingSchema(listing: {
  address: string;
  city: string;
  state: string;
  beds: number;
  sqft: string;
  price: string;
  photo: string | null;
  broker?: string;
  brokerage: string;
  mlsNum: string;
  source?: string;
}) {
  const priceNumber = Number(listing.price.replace(/[^0-9.]/g, ""));
  const sqftNumber = Number(listing.sqft.replace(/[^0-9.]/g, ""));
  const hasDisclosedAddress = listing.address !== "Address Upon Request";

  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": `${SITE_URL}/afh-club/listings#mls-${listing.mlsNum}`,
    name: hasDisclosedAddress
      ? `Adult Family Home for Sale — ${listing.address}, ${listing.city}, WA`
      : `Adult Family Home for Sale — ${listing.city}, WA (Address Upon Request)`,
    description: `${listing.beds}-bedroom Adult Family Home for sale in ${listing.city}, Washington — ${listing.sqft} sq ft. Listed by ${listing.broker ? `${listing.broker}, ` : ""}${listing.brokerage}. ${(listing.source ?? "nwmls").toUpperCase()} #${listing.mlsNum}.`,
    url: `${SITE_URL}/afh-club/listings`,
    ...(listing.photo ? { image: `${SITE_URL}${listing.photo}` } : {}),
    address: {
      "@type": "PostalAddress",
      ...(hasDisclosedAddress ? { streetAddress: listing.address } : {}),
      addressLocality: listing.city,
      addressRegion: listing.state,
      addressCountry: "US",
    },
    numberOfRooms: listing.beds,
    floorSize: {
      "@type": "QuantitativeValue",
      value: sqftNumber,
      unitCode: "FTK",
    },
    offers: {
      "@type": "Offer",
      price: priceNumber,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/afh-club/listings`,
      seller: {
        "@type": "RealEstateAgent",
        name: listing.broker,
        affiliation: listing.brokerage,
      },
    },
  };
}

/**
 * Wraps every current listing into an ItemList, so the /afh-club/listings
 * directory page itself is marked up as a page containing a set of
 * distinct real estate listings, not just a generic collection of text.
 */
export function realEstateListingsPageSchema(
  listings: {
    address: string;
    city: string;
    state: string;
    beds: number;
    sqft: string;
    price: string;
    photo: string | null;
    broker?: string;
    brokerage: string;
    mlsNum: string;
    source?: string;
  }[],
  name = "Adult Family Homes for Sale — Washington State",
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: listings.length,
    itemListElement: listings.map((listing, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: realEstateListingSchema(listing),
    })),
  };
}


/**
 * The About page (Dec 29, 2026, founder brief): a ProfilePage about the founder, whose Person
 * node is the featured broker's (same @id, so engines merge them), named as the hub's founder.
 * Only memberships and the award the page itself shows are listed (award confirmed by the owner, Dec 29, 2026).
 */
export const aboutProfileSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...hubOrganizationSchema["@graph"][0],
      ...(FEATURED_BROKER_IS_FOUNDER ? { founder: { "@id": `${SITE_URL}/#featured-broker` } } : {}),
    },
    websiteNode,
    {
      ...featuredProfessionalPerson,
      image: `${SITE_URL}/founder-portrait-3x.webp`,
      description:
        "Founder of Real Property Planning. Washington State licensed real estate broker and certified residential appraiser with more than 20 years in real estate, with a background in construction and contracting, residential appraisal, real estate brokerage, e-commerce and business ownership.",
      award: "Best Real Estate Agent 2026, National Association of Senior Advocates",
      memberOf: [
        ...featuredProfessionalPerson.memberOf,
        { "@type": "Organization", name: "Friends of King County Collaborative Law", url: "https://www.kingcountycollaborativelaw.org" },
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/about#profile`,
      url: `${SITE_URL}/about`,
      name: `About Real Property Planning and its founder, ${FEATURED_BROKER.name}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#featured-broker` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};
