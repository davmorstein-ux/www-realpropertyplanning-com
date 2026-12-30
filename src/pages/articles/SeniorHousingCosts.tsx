import Header from "@/components/Header";
import BackToArticles from "@/components/BackToArticles";
import HeroBandTitle from "@/components/HeroBandTitle";
import Footer from "@/components/Footer";
import BackToResources from "@/components/BackToResources";
import DisclaimerSection from "@/components/DisclaimerSection";
import SEOHead from "@/components/SEOHead";
import RelatedResourcesSection from "@/components/RelatedResourcesSection";
import { Link } from "react-router-dom";
import ArticleAudioPlayer from "@/components/ArticleAudioPlayer";
import audioAsset from "@/assets/the-real-cost-of-senior-housing.mp3";
import ArticleCover from "@/components/ArticleCover";
import { HUB_FOUNDER_NAME } from "@/data/featuredProfessionals";

const sectionBase = "py-14 md:py-20";
const contentWrap = "container px-6 lg:px-8";
const proseWrap = "max-w-3xl mx-auto";
const h2Class = "font-serif text-2xl md:text-3xl font-semibold text-foreground mt-10 mb-5";
const leadClass = "font-serif text-lg md:text-xl italic text-muted-foreground leading-[1.7] mb-8";
const pClass = "text-muted-foreground text-[17px] md:text-lg leading-[1.8] mb-5 last:mb-0";
const hrClass = "my-10 border-t border-border";
const inlineLink = "text-gold font-semibold underline underline-offset-2 hover:text-gold/80 transition-colors";

const relatedResources = [
  { title: "Senior Housing Options", href: "/articles/senior-housing-options" },
  { title: "Independent Living Costs", href: "/articles/independent-living-costs" },
  { title: "Memory Care Costs", href: "/articles/memory-care-costs" },
  { title: "CCRC Costs", href: "/articles/ccrc-costs" },
  { title: "Affordable Senior Housing", href: "/articles/affordable-senior-housing" },
  { title: "Aging in Place With Support", href: "/articles/aging-in-place" },
  { title: "Senior Living Advisors", href: "/senior-living-advisors" },
  { title: "Aging Life Care Managers", href: "/aging-life-care-managers" },
  { title: "Senior Move Managers", href: "/senior-move-managers" },
  { title: "Financial Planners & Advisors", href: "/professionals/financial-planners" },
  { title: "Building Your Professional Team", href: "/building-your-professional-team" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Senior Housing Costs: What Older Adults and Families Should Expect",
  description:
    "A practical guide to senior housing costs, including independent living, assisted living, memory care, CCRCs, affordable housing, and aging in place with support.",
  url: "https://realpropertyplanning.com/articles/senior-housing-costs",
};

const SeniorHousingCosts = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        ogType="article"
        title="Senior Housing Costs: What Older Adults and Families Should Expect"
        description="Understand senior housing costs including independent living, assisted living, memory care, CCRCs, affordable housing, and aging in place with support."
        jsonLd={jsonLd}
      />
      <Header />
      <main id="main-content">
        <HeroBandTitle as="h1">{"Senior Housing Costs"}</HeroBandTitle>

        {/* Article */}
        <section className={sectionBase + " bg-background"}>
          <div className={contentWrap}>
            <article className={proseWrap}>
              <div className="mb-6"><ArticleAudioPlayer audioSrc={audioAsset} /></div>
              <ArticleCover src="/Senior_Housing_Costs.webp" alt="Cover art: Senior Housing Costs" width={1024} height={1365} />
              <h2 className={h2Class + " mt-0"}>What Senior Housing Costs</h2>
              <p className={leadClass}>Understanding what it costs to grow older and how to prepare financially</p>

              <p className={pClass}><strong>By {HUB_FOUNDER_NAME}, REALTOR® and Founder of Real Property Planning</strong></p>

              <p className={pClass}>
                Throughout my real estate career, I have worked with many older couples and individuals who rely on the proceeds from selling their homes, along with their Social Security income, to cover their living expenses during retirement.
              </p>

              <p className={pClass}>
                What concerns me is that many of these individuals have not fully investigated what it actually costs to grow older, particularly if they eventually require assisted living or professional care in their homes.
              </p>

              <p className={pClass}>
                This is one of the reasons I developed the free <Link to="/cost-of-care-calculator" className={inlineLink}>cost of care calculators</Link> available on Real Property Planning. I wanted families to have an opportunity to understand these expenses well before they find themselves in a situation where care becomes necessary.
              </p>

              <p className={pClass}>
                The cost of growing older can be considerably more than many people anticipate.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What Senior Housing Costs in Washington State</h2>

              <p className={pClass}>
                The following figures provide a starting point for comparing the different types of senior housing and care available in Washington.
              </p>

              <div className="overflow-x-auto mb-5">
                <table className="w-full border-collapse text-left text-foreground text-[17px] md:text-lg">
                  <thead><tr><th scope="col" className="border-b border-border p-3 font-semibold">Housing or Care Option</th><th scope="col" className="border-b border-border p-3 font-semibold">Monthly Cost</th><th scope="col" className="border-b border-border p-3 font-semibold">Annual Cost</th></tr></thead>
                  <tbody>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium"><Link to="/cost-of-care-calculator/independent-living" className={inlineLink}>Independent Living</Link></th><td className="border-b border-border p-3 whitespace-nowrap">$3,145</td><td className="border-b border-border p-3 whitespace-nowrap">$37,740</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium"><Link to="/cost-of-care-calculator/adult-family-home" className={inlineLink}>Adult Family Home</Link></th><td className="border-b border-border p-3 whitespace-nowrap">$6,500</td><td className="border-b border-border p-3 whitespace-nowrap">$78,000</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium"><Link to="/cost-of-care-calculator/assisted-living" className={inlineLink}>Assisted Living</Link></th><td className="border-b border-border p-3 whitespace-nowrap">$7,600</td><td className="border-b border-border p-3 whitespace-nowrap">$91,200</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium"><Link to="/cost-of-care-calculator/in-home-care" className={inlineLink}>In-Home Care</Link></th><td className="border-b border-border p-3 whitespace-nowrap">$8,580</td><td className="border-b border-border p-3 whitespace-nowrap">$102,960</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium"><Link to="/cost-of-care-calculator/memory-care" className={inlineLink}>Memory Care</Link></th><td className="border-b border-border p-3 whitespace-nowrap">$9,500</td><td className="border-b border-border p-3 whitespace-nowrap">$114,000</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium"><Link to="/cost-of-care-calculator/nursing-home" className={inlineLink}>Skilled Nursing, Semi-Private Room</Link></th><td className="border-b border-border p-3 whitespace-nowrap">$13,155</td><td className="border-b border-border p-3 whitespace-nowrap">$157,860</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium"><Link to="/cost-of-care-calculator/nursing-home" className={inlineLink}>Skilled Nursing, Private Room</Link></th><td className="border-b border-border p-3 whitespace-nowrap">$15,969</td><td className="border-b border-border p-3 whitespace-nowrap">$191,628</td></tr>

                  </tbody>
                </table>
              </div>

              <p className={pClass}>
                <em>Source: <a href="https://assets.carescout.com/x/8fcb50422f/282102.pdf" className={inlineLink} target="_blank" rel="noopener noreferrer">CareScout 2025 Cost of Care Survey</a> for assisted living, in-home care and nursing homes. Independent living, adult family home and memory care figures are Real Property Planning's working estimates. Annual amounts are calculated from rounded monthly figures. In-home care assumes 44 hours of non-medical assistance per week.</em>
              </p>

              <p className={pClass}>
                These figures are intended for planning purposes. Actual costs can vary considerably depending on location, accommodations, amenities and the level of care required.
              </p>

              <p className={pClass}>
                The free <Link to="/cost-of-care-calculator" className={inlineLink}>Cost of Care Calculators</Link> allow you to compare housing options, estimate future costs and account for increases over time.
              </p>

              <div className="my-6 text-center">
                <Link to="/cost-of-care-calculator" className="rpp-dark-surface inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Calculate Your Future Cost of Care</Link>
                <p className="text-muted-foreground text-base mt-2">Free to use. No registration required.</p>
              </div>

              <hr className={hrClass} />

              <h2 className={h2Class}>Independent Living</h2>

              <p className={pClass}>
                Independent living is designed for seniors who are generally self-sufficient but no longer want the responsibilities associated with maintaining a home.
              </p>

              <p className={pClass}>
                Depending on the community, monthly fees may include:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">

                <li>Rent and utilities</li>

                <li>Meals</li>

                <li>Housekeeping</li>

                <li>Transportation</li>

                <li>Maintenance</li>

                <li>Social activities and recreational amenities</li>

              </ul>

              <p className={pClass}>
                When comparing independent living with remaining in your home, consider all of your current housing expenses, including property taxes, homeowners insurance, utilities, landscaping and repairs.
              </p>

              <p className={pClass}>
                Even someone who owns their home outright may be surprised by how much they spend maintaining it.
              </p>

              <p className={pClass}>
                <Link to="/cost-of-care-calculator/independent-living" className={inlineLink}>Independent Living Cost Calculator</Link>
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Assisted Living</h2>

              <p className={pClass}>
                Assisted living provides housing, meals, social opportunities and assistance with daily activities such as bathing, dressing and medication management.
              </p>

              <p className={pClass}>
                According to CareScout's 2025 survey, the median monthly cost of assisted living in Washington is $7,600, compared with $6,200 nationally.
              </p>

              <p className={pClass}>
                However, the difference in pricing between communities can be substantial.
              </p>

              <p className={pClass}>
                I have personally toured one of Washington State's finest assisted living communities and was extremely impressed with the building, amenities and staff. At the upper end of the market, housing and care can cost $15,000 to $25,000 or more per month.
              </p>

              <p className={pClass}>
                Another consideration is that the initial monthly rate may not include all the services a resident eventually requires.
              </p>

              <p className={pClass}>
                Someone entering assisted living while relatively independent may need considerably more assistance several years later. Families need to understand how those additional services will affect the monthly cost.
              </p>

              <p className={pClass}>
                <Link to="/cost-of-care-calculator/assisted-living" className={inlineLink}>Assisted Living Cost Calculator</Link>
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Adult Family Homes</h2>

              <p className={pClass}>
                Adult family homes are a particularly important housing option in Washington State.
              </p>

              <p className={pClass}>
                These licensed residential homes typically accommodate up to six residents, with qualifying homes permitted to accommodate up to eight.
              </p>

              <p className={pClass}>
                I have toured numerous adult family homes over the years and have seen considerable differences in their management, accommodations, amenities and quality of care.
              </p>

              <p className={pClass}>
                An adult family home can offer a more intimate residential setting than a large assisted living community. Some specialize in caring for residents with dementia or more complex medical needs.
              </p>

              <p className={pClass}>
                Real Property Planning uses $6,500 per month as an initial planning estimate, but actual private-pay rates can be considerably higher, particularly in higher-cost areas and when more specialized care is required.
              </p>

              <p className={pClass}>
                When comparing homes, I would place a great deal of importance on the management, caregivers and their ability to accommodate your needs as your health changes.
              </p>

              <p className={pClass}>
                The following resources can help families explore these options:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">

                <li><Link to="/cost-of-care-calculator/adult-family-home" className={inlineLink}>Adult Family Home Cost Calculator</Link></li>

                <li><Link to="/adult-family-home-costs" className={inlineLink}>Adult Family Home Costs by Washington City and County</Link></li>

              </ul>

              <hr className={hrClass} />

              <h2 className={h2Class}>Memory Care</h2>

              <p className={pClass}>
                Memory care provides specialized accommodations and supervision for individuals living with Alzheimer's disease and other forms of dementia.
              </p>

              <p className={pClass}>
                Real Property Planning uses approximately $9,500 per month as a planning estimate for memory care in Washington, although costs vary considerably among providers.
              </p>

              <p className={pClass}>
                Families need to understand what is included in that rate and whether the provider can continue caring for their loved one as dementia progresses.
              </p>

              <p className={pClass}>
                Moving someone with dementia to unfamiliar surroundings can be particularly difficult. Selecting a community or adult family home capable of accommodating changing care needs may help avoid another relocation.
              </p>

              <p className={pClass}>
                <Link to="/articles/memory-care-costs" className={inlineLink}>Learn more about Memory Care Costs</Link>
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Continuing Care Retirement Communities</h2>

              <p className={pClass}>
                Continuing care retirement communities (CCRCs), also known as Life Plan Communities, offer multiple levels of housing and care within one community.
              </p>

              <p className={pClass}>
                Residents may initially enter while they are relatively healthy and independent, with access to additional levels of care as their needs change.
              </p>

              <p className={pClass}>
                These communities often require a substantial entrance fee, which can amount to hundreds of thousands of dollars, in addition to ongoing monthly expenses.
              </p>

              <p className={pClass}>
                Contract terms vary significantly. Families should understand what happens to the entrance fee when a resident leaves or passes away, and whether higher levels of care are included in the agreement or charged separately.
              </p>

              <p className={pClass}>
                <Link to="/articles/ccrc-costs" className={inlineLink}>Learn more about Continuing Care Retirement Community Costs</Link>
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Affordable Senior Housing</h2>

              <p className={pClass}>
                Not everyone has substantial savings or home equity available to finance their retirement.
              </p>

              <p className={pClass}>
                Affordable senior housing programs may offer subsidized or income-based rent to qualifying individuals. However, these accommodations generally do not include extensive personal or nursing care.
              </p>

              <p className={pClass}>
                Availability can also be a challenge, particularly in communities where housing costs are high.
              </p>

              <p className={pClass}>
                Families who anticipate needing affordable senior housing should investigate eligibility requirements and waiting lists well in advance.
              </p>

              <p className={pClass}>
                <Link to="/articles/affordable-senior-housing" className={inlineLink}>Learn more about Affordable Senior Housing</Link>
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>The Cost of Remaining in Your Own Home</h2>

              <p className={pClass}>
                I believe many older adults underestimate how expensive it can eventually become to remain in their homes.
              </p>

              <p className={pClass}>
                Initially, they may only require a few hours of assistance each week. As they grow older, those few hours can become several hours each day.
              </p>

              <p className={pClass}>
                According to CareScout's 2025 survey, the median hourly cost for non-medical in-home care in Washington is $45.
              </p>

              <p className={pClass}>
                At that hourly rate, the cost of professional assistance would be approximately:
              </p>

              <div className="overflow-x-auto mb-5">
                <table className="w-full border-collapse text-left text-foreground text-[17px] md:text-lg">
                  <thead><tr><th scope="col" className="border-b border-border p-3 font-semibold">Hours of Care per Week</th><th scope="col" className="border-b border-border p-3 font-semibold">Monthly Cost</th></tr></thead>
                  <tbody>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium">10 hours</th><td className="border-b border-border p-3 whitespace-nowrap">$1,950</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium">20 hours</th><td className="border-b border-border p-3 whitespace-nowrap">$3,900</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium">30 hours</th><td className="border-b border-border p-3 whitespace-nowrap">$5,850</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium">44 hours</th><td className="border-b border-border p-3 whitespace-nowrap">$8,580</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium">56 hours</th><td className="border-b border-border p-3 whitespace-nowrap">$10,920</td></tr>

                  </tbody>
                </table>
              </div>

              <p className={pClass}>
                These calculations assume 52 weeks of care per year. Actual agency rates and arrangements vary.
              </p>

              <p className={pClass}>
                Remember, these expenses are in addition to the cost of maintaining and living in your home.
              </p>

              <p className={pClass}>
                For some people, remaining at home will continue to be their preferred option. For others, moving into a senior living community or adult family home may eventually become more affordable.
              </p>

              <p className={pClass}>
                <Link to="/cost-of-care-calculator/in-home-care" className={inlineLink}>In-Home Care Cost Calculator</Link>
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>How Long Will the Proceeds From Your Home Last?</h2>

              <p className={pClass}>
                For many seniors, their home represents the largest portion of their accumulated wealth.
              </p>

              <p className={pClass}>
                When the home is sold, those proceeds may be needed to supplement their monthly Social Security income for the remainder of their lives.
              </p>

              <p className={pClass}>
                Consider a hypothetical example of a senior who has $300,000 in net proceeds from selling their home and receives $2,500 per month in Social Security income.
              </p>

              <div className="overflow-x-auto mb-5">
                <table className="w-full border-collapse text-left text-foreground text-[17px] md:text-lg">
                  <thead><tr><th scope="col" className="border-b border-border p-3 font-semibold">Monthly Expenses and Resources</th><th scope="col" className="border-b border-border p-3 font-semibold">Amount</th></tr></thead>
                  <tbody>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium">Assisted living</th><td className="border-b border-border p-3 whitespace-nowrap">$7,600</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium">Social Security income</th><td className="border-b border-border p-3 whitespace-nowrap">$2,500</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium">Monthly shortfall</th><td className="border-b border-border p-3 whitespace-nowrap">$5,100</td></tr>

                    <tr><th scope="row" className="border-b border-border p-3 font-medium">Annual shortfall</th><td className="border-b border-border p-3 whitespace-nowrap">$61,200</td></tr>

                  </tbody>
                </table>
              </div>

              <p className={pClass}>
                At that rate, the $300,000 would cover the shortfall for just under five years.
              </p>

              <p className={pClass}>
                If expenses increased to $9,500 per month, those same funds would cover the shortfall for approximately three years and seven months.
              </p>

              <p className={pClass}>
                These simplified examples assume no changes in income, investment earnings, taxes, additional living expenses or future increases in care costs.
              </p>

              <p className={pClass}>
                When I speak with seniors about selling their homes, I believe it is important for them to understand how much money they will actually have available afterward and how long those funds might reasonably last.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Preparing Your Home for Sale Without Spending Unnecessarily</h2>

              <p className={pClass}>
                When helping a senior prepare their home for sale, I first assess what repairs are needed. I then determine which improvements are likely to have the greatest impact on the marketability of the property.
              </p>

              <p className={pClass}>
                Like most homeowners, seniors want to spend as little as possible preparing their homes for sale while receiving as much as possible in net proceeds.
              </p>

              <p className={pClass}>
                The difference is that many seniors do not have the available funds to pay for repairs or improvements upfront.
              </p>

              <p className={pClass}>
                Depending on the condition of the property, I may recommend addressing items such as:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">

                <li>Deferred maintenance</li>

                <li>Damaged or excessively worn flooring</li>

                <li>Interior or exterior painting</li>

                <li>Landscaping</li>

                <li>Cleaning and decluttering</li>

                <li>Repairs that might otherwise discourage prospective buyers</li>

              </ul>

              <p className={pClass}>
                I do not believe every home needs to be extensively remodeled before it is sold. Spending $30,000 on improvements does not necessarily mean the home will sell for $30,000 more.
              </p>

              <p className={pClass}>
                Some improvements can add considerably more value than they cost. Others may never pay for themselves.
              </p>

              <p className={pClass}>
                For homeowners in King, Snohomish and Pierce counties, Real Property Planning offers a free <Link to="/whats-my-remodel-worth" className={inlineLink}>Remodel Value Calculator</Link> that can provide a starting point for evaluating potential improvements.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What If You Cannot Afford the Repairs?</h2>

              <p className={pClass}>
                There are financing programs available to qualifying homeowners who need funds to prepare their properties for sale.
              </p>

              <p className={pClass}>
                Depending on the program, funds may be available for repairs, painting, flooring, landscaping, staging and other improvements, with repayment generally due when the sale closes or as otherwise required by the loan agreement.
              </p>

              <p className={pClass}>
                This can be particularly helpful for seniors who have substantial home equity but limited cash available.
              </p>

              <p className={pClass}>
                However, the money borrowed, along with any interest and fees, will reduce the net proceeds from the sale.
              </p>

              <p className={pClass}>
                Before borrowing money for improvements, I would want to understand whether the anticipated increase in the selling price justifies the expense.
              </p>

              <p className={pClass}>
                It is also important to understand what happens if the home takes longer than expected to sell or is withdrawn from the market.
              </p>

              <p className={pClass}>
                In some cases, selling the property in its existing condition may be the better decision.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Understanding Your Actual Net Proceeds</h2>

              <p className={pClass}>
                The selling price of a home is not the amount the homeowner will ultimately receive.
              </p>

              <p className={pClass}>
                Depending on the circumstances, expenses deducted from the sale proceeds may include:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">

                <li>Outstanding mortgage balances</li>

                <li>Home equity loans and lines of credit</li>

                <li>Pre-sale improvement loans</li>

                <li>Real estate brokerage commissions</li>

                <li>Washington State and local real estate excise taxes</li>

                <li>Title and escrow charges</li>

                <li>Outstanding liens</li>

                <li>Prorated property taxes</li>

                <li>Other negotiated closing costs</li>

              </ul>

              <p className={pClass}>
                Preparing an estimated seller's net proceeds statement before listing the property can help seniors and their families understand how much money is likely to be available for future housing and care.
              </p>

              <p className={pClass}>
                This is particularly important when those proceeds represent a significant portion of someone's retirement resources.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What I Am Doing to Prepare for My Own Retirement</h2>

              <p className={pClass}>
                At 63 years old, I find myself giving considerably more thought to retirement than I ever imagined I would in my younger years.
              </p>

              <p className={pClass}>
                There are three financial objectives that are particularly important to me:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">

                <li>Having my home paid off.</li>

                <li>Accumulating as much savings as reasonably possible.</li>

                <li>Having a source of income beyond Social Security.</li>

              </ul>

              <p className={pClass}>
                I realize that not everyone is in a position to accomplish all three.
              </p>

              <p className={pClass}>
                Having a mortgage in retirement is not necessarily a bad thing, particularly if the payments are manageable and adequate savings are available. For me personally, however, eliminating that monthly obligation is an important consideration.
              </p>

              <p className={pClass}>
                Even if my home is paid off, I will still need to pay property taxes, insurance, utilities and maintenance expenses for as long as I own it.
              </p>

              <p className={pClass}>
                I also place considerable importance on maintaining my health. I exercise regularly, try to eat well and do my best to take care of myself.
              </p>

              <p className={pClass}>
                I understand that good health is never guaranteed, regardless of how well someone takes care of themselves. My objective is to remain healthy and independent for as long as possible and to enjoy those years.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Questions to Ask Before Choosing Senior Housing</h2>

              <p className={pClass}>
                Before making a commitment to any senior living arrangement, I would encourage families to ask:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">

                <li>What is included in the monthly rate?</li>

                <li>What services result in additional charges?</li>

                <li>Is there an additional fee for a spouse?</li>

                <li>How frequently do rates increase?</li>

                <li>How will costs change if more care is needed?</li>

                <li>Are there entrance fees or deposits?</li>

                <li>Does the provider accept Medicaid?</li>

                <li>What happens if the resident eventually exhausts their personal savings?</li>

              </ul>

              <p className={pClass}>
                Washington families should also become familiar with the state's <a href="https://app.leg.wa.gov/rcw/default.aspx?cite=70.129.180" className={inlineLink} target="_blank" rel="noopener noreferrer">Medicaid acceptance disclosure requirements</a> and obtain the provider's policy in writing before admission.
              </p>

              <p className={pClass}>
                For additional guidance, read <Link to="/articles/how-to-choose-senior-housing" className={inlineLink}>How to Choose Senior Housing</Link>.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Start Planning Before You Need Care</h2>

              <p className={pClass}>
                One of the things I would most like to accomplish through Real Property Planning is to encourage people to educate themselves about aging before they are confronted with a situation that requires them to make immediate decisions.
              </p>

              <p className={pClass}>
                Whether you are approaching retirement, already retired or helping an aging parent, take a little time to understand what housing and care may cost in the future.
              </p>

              <p className={pClass}>
                The <Link to="/cost-of-care-calculator" className={inlineLink}>Cost of Care Calculators</Link> are free to use and do not require you to provide your contact information.
              </p>

              <p className={pClass}>
                Compare several housing options, consider how your expenses might change over time and discuss your findings with your family and, when appropriate, a financial planner.
              </p>

              <p className={pClass}>
                You may find that you are better prepared than you thought. You may also discover that there are things you could be doing today to improve your financial circumstances later in life.
              </p>

              <p className={pClass}>
                Either way, I believe it is much better to know now.
              </p>

            </article>
          </div>
        </section>

        <BackToArticles />
        <RelatedResourcesSection resources={relatedResources} />
        <DisclaimerSection />
      </main>
      <BackToResources />
      <Footer />
    </div>
  );
};

export default SeniorHousingCosts;
