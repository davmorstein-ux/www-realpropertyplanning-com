import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BackToLongTermCare from "@/components/BackToLongTermCare";
import DisclaimerSection from "@/components/DisclaimerSection";
import HeroBandTitle from "@/components/HeroBandTitle";
import ArticleAudioPlayer from "@/components/ArticleAudioPlayer";
import { Link } from "react-router-dom";
import NextQuestions from "@/components/NextQuestions";
import QuickAnswers from "@/components/QuickAnswers";

const h2Class = "font-serif text-[28px] font-semibold text-[hsl(215,45%,18%)] mt-10 mb-4";
const pClass = "font-body text-lg leading-[1.8] text-[hsl(220,25%,22%)] mt-6";
const leadClass = "font-body text-lg leading-[1.8] text-[hsl(220,25%,22%)]";
const hrClass = "border-t border-[hsl(220,15%,85%)] my-10";
const inlineLink =
  "underline decoration-1 underline-offset-2 text-[hsl(215,45%,18%)] hover:text-[hsl(215,45%,28%)] transition-colors";

const MedicaidAndLongTermCare = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Medicaid & Long-Term Care in Washington State: What Families Need to Know"
        description="A comprehensive guide to Medicaid long-term care coverage in Washington State — eligibility, spend-down, adult family homes, assisted living, WA Cares, and why early planning matters."
      />
      <Header />
      <main id="main-content">
<HeroBandTitle as="h1">Medicaid &amp; Long-Term Care in Washington State: What Families Need to Know</HeroBandTitle>
<QuickAnswers />

        <section className="bg-[hsl(40,20%,98%)] px-6 pt-12 pb-16">
          <div className="max-w-[760px] mx-auto">
            <h2 className={h2Class + " mt-0"}>
              Medicaid &amp; Long-Term Care in Washington State: What Families Need to Know
            </h2>
            <p className={leadClass}>
              Medicaid is the largest payer of long-term care in America, and in Washington it pays for care in nursing
              homes, adult family homes, assisted living and at home. This guide covers who qualifies, how the spend-down
              and look-back work, and why planning early matters. For how Medicaid differs from Medicare, see{" "}
              <Link to="/medicare-vs-medicaid" className={inlineLink}>
                Medicare vs. Medicaid in Washington State
              </Link>
              .
            </p>

            <div className="mb-6">
              <ArticleAudioPlayer audioSrc="/audio/medicaid-and-long-term-care.mp3" />
              <p className={leadClass}>The recording is from an earlier version. The written eligibility figures have been updated for 2027.</p>
            </div>

            <p className={pClass}>
              A common misconception is that Medicaid is only for the very poor and will never apply to your family.
              That belief often lasts until a parent needs nursing home care and savings start going faster than anyone
              expected.
            </p>
            <p className={pClass}>
              Medicaid is not just for people who have always had low incomes. Many middle-class families come to rely
              on it after years of paying privately for care have used up their savings.
            </p>

            <hr className={hrClass} />

            <h2 className={h2Class}>What Medicaid Covers for Long-Term Care in Washington</h2>
            <p className={pClass}>
              In Washington State, Medicaid covers a broad range of long-term care services for eligible individuals.
              This includes nursing home care, adult family home care, assisted living facility care, in-home care and
              personal care services, adult day health programs, and case management services.
            </p>
            <p className={pClass}>
              The program that covers most of these services in Washington is called Apple Health (Washington&apos;s
              Medicaid program). Long-term care services are administered through the Department of Social and Health
              Services (DSHS) and its Home and Community Living Administration (HCLA), which took over the former Aging
              and Long-Term Support Administration&apos;s (ALTSA) programs in 2025.
            </p>
            <p className={pClass}>
              For older adults and individuals with disabilities who need long-term care, the relevant programs are
              typically Community First Choice (CFC), the COPES waiver (Community Options Program Entry System), and
              Medicaid Personal Care (MPC). PACE is another option for people 65 and older, or 55 to 64 and blind or
              disabled, who live in a PACE service area and need nursing facility level of care. These programs help people receive care in the least restrictive setting possible, meaning at
              home or in a smaller residential setting, before moving to a nursing facility.
            </p>

            <hr className={hrClass} />

            <h2 className={h2Class}>Who Qualifies for Medicaid Long-Term Care in Washington</h2>
            <p className={pClass}>
              Medicaid eligibility for long-term care in Washington involves two separate tests: a medical need test and
              a financial eligibility test. Both must be met.
            </p>
            <p className={pClass}>
              For nursing home, COPES, and Community First Choice coverage, the medical need test requires that the
              individual have a level of care need that meets the state&apos;s criteria for nursing facility level of
              care. (Medicaid Personal Care has a lower threshold.) This does not mean they must be in a nursing home. It means
              their care needs are significant enough that they could qualify for that level of support.
            </p>
            <p className={pClass}>
              The financial eligibility test looks at both income and assets. For home and community programs such as
              COPES, the 2027 special income level is $3,087 a month (300% of the $1,029 SSI rate). For nursing home care there is
              no fixed income cap: a person whose income is less than the cost of their care may still qualify, and most
              of their income then goes toward that cost.
            </p>
            <p className={pClass}>
              The resource (asset) limit is $2,000 for a single person, or $3,000 for a married couple who both receive
              care. A primary residence, one vehicle, personal belongings, and certain other assets are exempt from the
              asset calculation. However, for nursing home and COPES coverage, home equity above $1,172,000 (2027) makes
              the applicant ineligible unless a spouse, or a child who is under 21, blind or disabled, lives in the home.
              Under current federal law that ceiling falls to $1 million on January 1, 2028,
              except for homes on land zoned for agriculture.
            </p>
            <p className={pClass}>
              For married couples, the rules are more complex. The community spouse (the partner who remains at home)
              is entitled to keep a portion of the couple&apos;s assets, known as the Community Spouse Resource
              Allowance (up to $168,720 in 2027), as well as a minimum monthly income. These protections exist
              specifically to prevent the healthy spouse from being impoverished by the cost of the other&apos;s care.
            </p>
            <p className={pClass}>
              For everything about the house itself (keeping it exempt, an empty house, selling it, giving it to family,
              the spouse at home and estate recovery after death), see{" "}
              <Link to="/long-term-care/medicaid-and-the-family-home" className="underline underline-offset-2 font-semibold">
                Medicaid and the family home
              </Link>
              .
            </p>

            <hr className={hrClass} />

            <p className={pClass}>Source: <a className={inlineLink} href="https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf" target="_blank" rel="noopener noreferrer">CMS 2027 SSI and spousal impoverishment standards</a> and <a className={inlineLink} href="https://app.leg.wa.gov/WAC/default.aspx?cite=182-513-1350" target="_blank" rel="noopener noreferrer">Washington WAC 182-513-1350</a>.</p>
            <h2 className={h2Class}>The Medicaid Spend-Down in Washington</h2>
            <p className={pClass}>
              Many families go through what is called the spend-down: using their own assets to pay for care until they
              reach Medicaid eligibility thresholds.
            </p>
            <p className={pClass}>
              This is not a failure of planning. It is how the system is designed to work. Medicaid is a payer of last
              resort, meaning it steps in after other resources have been used. But the way assets are spent down
              matters enormously. Money spent on care is treated differently than money transferred to family members.
              Washington State has a five-year (60-month) look-back period for asset transfers. Gifts or
              transfers for less than fair value made within five years before applying can cause a penalty period:
              months when Medicaid will not pay for long-term care, based on the amount given away. (This penalty does
              not apply to someone who needs only Community First Choice in-home care.)
            </p>
            <p className={pClass}>
              This is why early planning with an elder law attorney matters. The strategies available
              to families who plan five or more years in advance are substantially greater than those available to
              families who begin planning after a crisis.
            </p>

            <hr className={hrClass} />

            <h2 className={h2Class}>Medicaid and Adult Family Homes in Washington</h2>
            <p className={pClass}>
              In Washington State, Medicaid covers care in adult family homes, not just nursing homes.
            </p>
            <p className={pClass}>
              Adult family homes that are licensed by the state and contracted with DSHS can accept Medicaid residents.
              This opens up another option: a small, home-like residential setting with
              personalized care, in a familiar neighborhood, at a cost covered by Medicaid.
            </p>
            <p className={pClass}>
              Most Washington adult family homes hold a Medicaid contract, but holding a contract is not the same as having a Medicaid bed open: many homes limit how many Medicaid residents they take. Families who
              anticipate needing Medicaid coverage for an adult family home placement should begin researching options
              well before the need becomes urgent, because availability is limited and waitlists are common.
            </p>

            <hr className={hrClass} />

            <h2 className={h2Class}>Medicaid and Assisted Living in Washington</h2>
            <p className={pClass}>
              Washington State also contracts with certain assisted living facilities to provide Medicaid-funded care.
              These facilities offer three levels of service packages, ranging from basic personal care to more
              intensive support. The level of service and the corresponding Medicaid reimbursement are determined by an
              assessment of the individual&apos;s care needs.
            </p>
            <p className={pClass}>
              As with adult family homes, not all assisted living facilities in Washington accept Medicaid. Finding a
              Medicaid-contracted assisted living facility with available space in a location that works for the family
              requires time and advance planning.
            </p>

            <hr className={hrClass} />

            <h2 className={h2Class}>WA Cares: Washington&apos;s Long-Term Care Insurance Program</h2>
            <p className={pClass}>
              Washington State is the only state that has created a mandatory public long-term care insurance program
              for workers. Called WA Cares, the program began collecting premiums in 2023 and
              started paying benefits in July 2026.
            </p>
            <p className={pClass}>
              Eligible workers who have paid into the program and meet the benefit triggers can receive up to $36,500 in
              lifetime benefits (an amount that grows with inflation) to use for a range of long-term care services
              including personal care, facility care, transportation, meal delivery, and home modifications.
            </p>
            <p className={pClass}>
              WA Cares is not a substitute for Medicaid. It is a supplemental benefit: a first layer of coverage that
              can help families delay or reduce their reliance on Medicaid. Families with working members should work
              out how WA Cares fits into their long-term care plan.
            </p>

            <hr className={hrClass} />

            <h2 className={h2Class}>The Role of Medicaid Planning in Washington</h2>
            <p className={pClass}>
              Medicaid planning is not about hiding assets or gaming the system. It is about understanding the rules,
              which are complex, consequential and frequently misunderstood, and making decisions with enough time to
              make them well.
            </p>
            <p className={pClass}>
              Families who start early can work with an elder law attorney to understand their options and with a
              financial planner who understands long-term care costs, and make decisions deliberately rather than under
              duress.
            </p>
            <p className={pClass}>
              A financial planner who specializes in senior care costs can help families model realistic scenarios:
              what care might cost, how long assets might last, when Medicaid might become relevant, and what steps can
              be taken now to preserve options later.
            </p>

            <hr className={hrClass} />

            <h2 className={h2Class}>Starting the Medicaid Conversation Early</h2>
            <p className={pClass}>
              If Medicaid may be part of your family&apos;s long-term care picture, even years from now, start the
              conversation now. The rules may change, but the main reason is that the strategies available to you narrow
              significantly the closer you get to needing care.
            </p>
            <p className={pClass}>
              Families who plan early have more options than families who wait.
            </p>

            <hr className={hrClass} />

            <p className={pClass + " italic"}>
              Professionals who can help include{" "}
              <Link to="/for-elder-law-attorneys" className={inlineLink}>
                elder law attorneys
              </Link>
              ,{" "}
              <Link to="/professionals/financial-planners" className={inlineLink}>
                financial planners
              </Link>
              , and{" "}
              <Link to="/senior-living-advisors" className={inlineLink}>
                senior living advisors
              </Link>{" "}
              who understand the full landscape of long-term care in Washington State.
            </p>
          </div>
        </section>

        <BackToLongTermCare />
        <DisclaimerSection />
        <NextQuestions />
      </main>
      <Footer />
    </div>
  );
};

export default MedicaidAndLongTermCare;
