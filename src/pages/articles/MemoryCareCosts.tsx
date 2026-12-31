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
import audioAsset from "@/assets/memory-care-costs.mp3";
import ArticleCover from "@/components/ArticleCover";

import { HUB_FOUNDER_NAME } from "@/data/featuredProfessionals";
import ArticleContents from "@/components/ArticleContents";
import { useRef } from "react";
const sectionBase = "py-14 md:py-20";
const contentWrap = "container px-6 lg:px-8";
const proseWrap = "max-w-3xl mx-auto";
const h2Class = "font-serif text-2xl md:text-3xl font-semibold text-foreground mt-10 mb-5";
const pClass = "text-muted-foreground text-[17px] md:text-lg leading-[1.8] mb-5 last:mb-0";
const hrClass = "my-10 border-border/60";
const inlineLink = "text-gold font-semibold underline underline-offset-2 hover:text-gold/80 transition-colors";

const relatedResources = [
  { title: "Senior Living Advisors", href: "/senior-living-advisors" },
  { title: "Aging Life Care Managers", href: "/aging-life-care-managers" },
  { title: "Senior Move Managers", href: "/senior-move-managers" },
  { title: "Financial Planners & Advisors", href: "/professionals/financial-planners" },
  { title: "Senior Housing Options", href: "/articles/senior-housing-options" },
  { title: "Building Your Professional Team", href: "/building-your-professional-team" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Memory Care Costs for Families: What to Expect",
  description:
    "A practical guide to memory care costs for families, including what is typically included, extra fees to watch for, and how to compare communities for dementia and Alzheimer's care.",
  url: "https://realpropertyplanning.com/articles/memory-care-costs",
};

const MemoryCareCosts = () => {
  const articleRef = useRef<HTMLElement>(null);
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        ogType="article"
        title="Memory Care Costs for Families: What to Expect"
        description="Understand memory care costs for families. Learn what is included, extra fees to watch for, and how to compare communities before choosing memory care for a loved one."
        jsonLd={jsonLd}
      />
      <Header />
      <main id="main-content">
        <HeroBandTitle as="h1">{"Memory Care Costs"}</HeroBandTitle>

        {/* Article */}
        <section className={sectionBase + " bg-background"}>
          <div className={contentWrap}>
            <article className={proseWrap} ref={articleRef}>
              <div className="mb-6"><ArticleAudioPlayer audioSrc={audioAsset} /></div>
              {/* "In this article" (Oct 27, 2026): built from this article's own h2s. */}
              <ArticleContents articleRef={articleRef} />
              <ArticleCover src="/Memory_Care_Costs.webp" alt="Cover art: Memory Care Costs" width={1086} height={1448} />
              <h2 className={h2Class + " mt-0"} data-toc="skip">Memory Care Costs</h2>

              <p className="text-muted-foreground text-lg md:text-xl italic mb-8">
                Recognizing the signs of dementia, understanding the cost of care and preparing for what lies ahead
              </p>

              <p className={pClass}><strong>By {HUB_FOUNDER_NAME}, REALTOR® and Founder of Real Property Planning</strong></p>

              <h2 className={h2Class}>My Family's Experience With Dementia</h2>

              <p className={pClass}>
                My brother was born with a rare neurological condition known as <strong>Agenesis of the Corpus Callosum (ACC)</strong>. It is a congenital brain condition in which the main bundle of nerve fibers connecting the left and right sides of the brain is partially or completely absent.
              </p>

              <p className={pClass}>
                The condition affects individuals differently. Some live independently and have normal intelligence, while others experience developmental delays, cognitive difficulties, seizures or require lifelong care and assistance.
              </p>

              <p className={pClass}>
                If you have ever watched the 1988 movie <em>Rain Man</em>, starring Dustin Hoffman and Tom Cruise, you may be somewhat familiar with this condition. Hoffman's character, Raymond Babbitt, was inspired by Kim Peek, a man who was born without a corpus callosum and possessed extraordinary memory abilities. Although Raymond was portrayed as having autism, ACC is a distinct neurological condition.
              </p>

              <p className={pClass}>
                In my brother's case, his disability prevents him from living independently, and my mother had assumed responsibility for his daily care and well-being.
              </p>

              <p className={pClass}>
                As her dementia progressed, she would become lost while driving and increasingly relied on my brother to give her directions to and from their destinations. When he hesitated or was unsure which way to go, she would become upset, causing him considerable stress.
              </p>

              <p className={pClass}>
                Over time, my mother became increasingly paranoid and concerned that my three sisters and I were going to take my brother away from her.
              </p>

              <p className={pClass}>
                It wasn't that we were ignoring the signs of dementia. We simply weren't familiar enough with the early symptoms to fully understand what was happening.
              </p>

              <p className={pClass}>
                My mother refused assistance and did not want anyone coming into her home to check on her or offer help.
              </p>

              <p className={pClass}>
                Unfortunately, she eventually suffered a fall in which she hit her head and never recovered.
              </p>

              <p className={pClass}>
                Because my brother depended on her for his daily care, my sisters and I immediately had to find him another place to live where his needs could be accommodated.
              </p>

              <p className={pClass}>
                For aging parents caring for an adult child with a disability, there is an additional question that needs to be addressed: Who will care for that child when the parents are no longer capable of doing so?
              </p>

              <p className={pClass}>
                Looking back, I wish we had made the time to sit down with my mother and discuss plans for both her future and my brother's before her dementia progressed.
              </p>

              <p className={pClass}>
                <em>Learn more about <a href="https://my.clevelandclinic.org/health/diseases/6029-agenesis-of-the-corpus-callosum-acc" className={inlineLink} target="_blank" rel="noopener noreferrer">Agenesis of the Corpus Callosum</a>.</em>
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Recognizing the Early Signs of Dementia</h2>

              <p className={pClass}>
                Dementia does not always begin with someone forgetting names or misplacing their belongings. Changes in personality, judgment and behavior may also be warning signs.
              </p>

              <p className={pClass}>
                Alzheimer's disease is the most common cause of dementia, although other medical conditions can cause similar symptoms.
              </p>

              <p className={pClass}>
                According to the <a href="https://www.alz.org/alzheimers-dementia/10_signs" className={inlineLink} target="_blank" rel="noopener noreferrer">Alzheimer's Association</a>, potential warning signs include:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">
                <li>Difficulty completing familiar tasks.</li>
                <li>Becoming lost in familiar surroundings.</li>
                <li>Difficulty managing finances or paying bills.</li>
                <li>Changes in judgment and decision-making.</li>
                <li>Increased suspicion, anxiety or irritability.</li>
                <li>Withdrawal from social activities.</li>
                <li>Difficulty following conversations.</li>
                <li>Memory loss that interferes with daily life.</li>
              </ul>

              <p className={pClass}>
                These symptoms do not necessarily mean someone has dementia. A medical evaluation is important because other health conditions can cause similar changes.
              </p>

              <p className={pClass}>
                Had my sisters and I been more familiar with these warning signs, I believe we would have approached my mother's situation differently.
              </p>

              <p className={pClass}>
                Driving is another particularly sensitive subject. For many older adults, driving represents independence. Giving up that independence can be difficult, but getting lost while driving should not be dismissed.
              </p>

              <p className={pClass}>
                The <a href="https://www.nia.nih.gov/health/safety/driving-safety-and-alzheimers-disease" className={inlineLink} target="_blank" rel="noopener noreferrer">National Institute on Aging</a> provides guidance on recognizing when dementia may be affecting someone's ability to drive safely.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Finding the Time to Have the Conversation</h2>

              <p className={pClass}>
                One of the biggest challenges families face is finding the time.
              </p>

              <p className={pClass}>
                My sisters and I were busy with our own lives, raising children and managing our responsibilities. Like many families, we had no reason to believe that we would suddenly find ourselves in the position we did.
              </p>

              <p className={pClass}>
                It is easy to assume there will be time to address these matters later.
              </p>

              <p className={pClass}>
                I encourage families to make time for these discussions while their parents are still able to participate in making decisions about their future.
              </p>

              <p className={pClass}>
                If a parent is also caring for a spouse, an adult child with a disability or another dependent family member, there should be a plan for that person's care as well.
              </p>

              <p className={pClass}>
                My family's experience taught me how quickly that responsibility can change hands.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What Is Memory Care?</h2>

              <p className={pClass}>
                Memory care is a specialized form of residential care designed to accommodate individuals living with Alzheimer's disease and other forms of dementia.
              </p>

              <p className={pClass}>
                In Washington State, memory care may be provided in a dedicated community, a specialized section of an assisted living community or an adult family home with appropriate dementia specialty training and capabilities.
              </p>

              <p className={pClass}>
                Services may include:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">
                <li>Around-the-clock supervision.</li>
                <li>Assistance with personal hygiene, dressing and bathing.</li>
                <li>Medication management.</li>
                <li>Structured daily activities.</li>
                <li>Meals and nutritional support.</li>
                <li>Assistance with mobility.</li>
                <li>Secure environments designed to reduce wandering risks.</li>
                <li>Staff trained to respond to confusion, agitation and behavioral changes.</li>
              </ul>

              <p className={pClass}>
                The level of care varies by provider. Families should confirm that a community can accommodate both the person's current needs and reasonably anticipated future needs.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>When Does Memory Care Become Necessary?</h2>

              <p className={pClass}>
                There is no particular age or stage of dementia at which everyone needs to move into residential memory care.
              </p>

              <p className={pClass}>
                The decision depends on the individual's health, safety, behavior, living environment and the availability of family or professional caregivers.
              </p>

              <p className={pClass}>
                Situations that may indicate additional care is needed include:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">
                <li>Repeatedly becoming lost or wandering away from home.</li>
                <li>Forgetting to turn off appliances.</li>
                <li>Difficulty managing medications.</li>
                <li>Frequent falls or other safety concerns.</li>
                <li>Increasing behavioral changes that caregivers cannot safely manage.</li>
                <li>Inability to manage everyday personal needs.</li>
                <li>A family caregiver whose own physical or emotional health is suffering.</li>
              </ul>

              <p className={pClass}>
                A physician and an <Link to="/aging-life-care-managers" className={inlineLink}>Aging Life Care Manager</Link> can help families understand the person's needs and evaluate appropriate care arrangements.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What Does Memory Care Cost in Washington State?</h2>

              <p className={pClass}>
                Memory care generally costs more than traditional assisted living because residents often require additional supervision, specialized caregivers and security measures.
              </p>

              <p className={pClass}>
                The following figures provide a starting point for Washington families.
              </p>

              <div className="overflow-x-auto mb-5">
                <table className="w-full border-collapse text-left text-foreground text-[16px] md:text-lg">
                  <thead><tr><th scope="col" className="border-b border-border px-1.5 py-3 md:p-3 font-semibold">Type of Care</th><th scope="col" className="border-b border-border px-1.5 py-3 md:p-3 font-semibold">Estimated Monthly Cost</th><th scope="col" className="border-b border-border px-1.5 py-3 md:p-3 font-semibold">Annual Cost</th></tr></thead>
                  <tbody>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">Assisted living</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$7,600</td><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$91,200</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">Memory care</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$9,000–$10,000+</td><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$108,000–$120,000+</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">Skilled nursing — semi-private room</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$13,155</td><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$157,860</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">Skilled nursing — private room</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$15,969</td><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$191,628</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">In-home care — 24 hours a day</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$32,850</td><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$394,200</td></tr>
                  </tbody>
                </table>
              </div>

              <p className={pClass}>
                The assisted living and nursing home figures are based on the <a href="https://assets.carescout.com/x/8fcb50422f/282102.pdf" className={inlineLink} target="_blank" rel="noopener noreferrer">CareScout 2025 Cost of Care Survey</a>. The memory care figures are Real Property Planning's working estimates, as CareScout does not report a separate statewide memory care median. The round-the-clock home care example assumes continuous paid care at $45 per hour.
              </p>

              <p className={pClass}>
                Actual expenses will depend on location, individual care requirements and the provider selected.
              </p>

              <p className={pClass}>
                Families can use the free <Link to="/cost-of-care-calculator" className={inlineLink}>Cost of Care Calculators</Link> on Real Property Planning to estimate how long their available financial resources might last under different care arrangements.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What Is Included in the Monthly Cost?</h2>

              <p className={pClass}>
                Before comparing communities, obtain a detailed explanation of their pricing.
              </p>

              <p className={pClass}>
                A community advertising a monthly rate of $9,000 may ultimately cost considerably more if the resident requires services beyond those included in the advertised rate.
              </p>

              <p className={pClass}>
                Ask whether the monthly fee includes:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">
                <li>Meals and snacks.</li>
                <li>Housekeeping and laundry.</li>
                <li>Medication management.</li>
                <li>Personal care assistance.</li>
                <li>Incontinence care.</li>
                <li>Transportation to medical appointments.</li>
                <li>Specialized behavioral support.</li>
                <li>Activities and social programs.</li>
                <li>Additional assistance as care needs increase.</li>
              </ul>

              <p className={pClass}>
                Also ask about entrance fees, annual rate increases, deposits and charges associated with moving out.
              </p>

              <p className={pClass}>
                Families should request a written estimate based on their loved one's assessed care needs rather than relying solely on the advertised starting price.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Management and Staff Make All the Difference</h2>

              <p className={pClass}>
                As a real estate broker, I have toured numerous senior living communities and adult family homes throughout my career.
              </p>

              <p className={pClass}>
                Some have impressed me considerably more than others.
              </p>

              <p className={pClass}>
                Although the condition of the property, cleanliness, amenities and quality of meals are important, I place a great deal of importance on the people responsible for managing the community.
              </p>

              <p className={pClass}>
                When someone is living with dementia, patience, compassion and an understanding of their condition are particularly important.
              </p>

              <p className={pClass}>
                I would want to know that the community has a good track record of caring for individuals with dementia and that management understands the challenges associated with the condition.
              </p>

              <p className={pClass}>
                In Washington, the <a href="https://www.dshs.wa.gov/adult-and-aging-services/information-long-term-care-providers/long-term-care-training-and-classes/adult-family-homes-training-requirements" className={inlineLink} target="_blank" rel="noopener noreferrer">Department of Social and Health Services (DSHS)</a> establishes specialty training requirements for providers serving residents with dementia.
              </p>

              <p className={pClass}>
                Families should verify the provider's license, applicable specialty designation, training and inspection history.
              </p>

              <p className={pClass}>
                Having the appropriate credentials is important, but I would also spend time observing how staff interact with residents.
              </p>

              <p className={pClass}>
                Are they patient? Do they speak respectfully to residents? Do residents appear comfortable around them? How do staff respond when someone becomes confused or agitated?
              </p>

              <p className={pClass}>
                These observations can tell you a great deal about the quality of care your family member may receive.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Adult Family Homes as an Alternative to Larger Memory Care Communities</h2>

              <p className={pClass}>
                A larger memory care community is not the only option available to Washington families.
              </p>

              <p className={pClass}>
                Some adult family homes specialize in caring for individuals with Alzheimer's disease and other forms of dementia.
              </p>

              <p className={pClass}>
                Their smaller residential setting may be more comfortable for individuals who respond well to familiar surroundings, consistent caregivers and established routines.
              </p>

              <p className={pClass}>
                However, not every adult family home can accommodate advanced dementia or complicated behavioral and medical needs.
              </p>

              <p className={pClass}>
                When touring an adult family home, ask about:
              </p>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">
                <li>Experience caring for residents with dementia.</li>
                <li>Applicable specialty designations and caregiver training.</li>
                <li>Overnight staffing and supervision.</li>
                <li>The ability to accommodate changing care requirements.</li>
                <li>Emergency procedures.</li>
                <li>Circumstances that could require the resident to move elsewhere.</li>
                <li>Whether Medicaid is accepted if private funds are eventually depleted.</li>
              </ul>

              <p className={pClass}>
                Families should compare the individual providers rather than assume one type of residential care is always better than another.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Memory Care for Married Couples</h2>

              <p className={pClass}>
                When one spouse develops dementia and the other remains relatively independent, the decision becomes more complicated.
              </p>

              <p className={pClass}>
                Some senior living communities have independent living, assisted living and memory care accommodations on the same campus. This may allow married couples to remain close to one another even when their care requirements differ.
              </p>

              <p className={pClass}>
                Other couples may prefer to remain together in their own home, with professional caregivers providing assistance.
              </p>

              <p className={pClass}>
                Families should consider not only the needs of the spouse experiencing dementia but also the physical health, emotional well-being and financial security of the other spouse.
              </p>

              <p className={pClass}>
                When comparing communities, ask whether accommodations are available for couples with different care requirements and how those arrangements are priced.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Comparing Memory Care With In-Home Care</h2>

              <p className={pClass}>
                Many families understandably want their parents to remain in their own homes for as long as possible.
              </p>

              <p className={pClass}>
                In-home care can be an excellent option, particularly when only a few hours of assistance are needed each day.
              </p>

              <p className={pClass}>
                However, the financial picture can change considerably when supervision is required throughout the day and night.
              </p>

              <p className={pClass}>
                At an illustrative hourly rate of $45:
              </p>

              <div className="overflow-x-auto mb-5">
                <table className="w-full border-collapse text-left text-foreground text-[16px] md:text-lg">
                  <thead><tr><th scope="col" className="border-b border-border px-1.5 py-3 md:p-3 font-semibold">Daily Paid Care</th><th scope="col" className="border-b border-border px-1.5 py-3 md:p-3 font-semibold">Approximate Monthly Cost</th><th scope="col" className="border-b border-border px-1.5 py-3 md:p-3 font-semibold">Annual Cost</th></tr></thead>
                  <tbody>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">4 hours</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$5,475</td><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$65,700</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">8 hours</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$10,950</td><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$131,400</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">12 hours</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$16,425</td><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$197,100</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">24 hours</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$32,850</td><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$394,200</td></tr>
                  </tbody>
                </table>
              </div>

              <p className={pClass}>
                These figures are based on 365 days of care per year, divided into 12 months.
              </p>

              <p className={pClass}>
                They do not include the additional expenses associated with maintaining the person's home, including property taxes, insurance, utilities, maintenance and food.
              </p>

              <p className={pClass}>
                Families also need to consider the physical and emotional toll on unpaid family caregivers.
              </p>

              <p className={pClass}>
                The lowest-cost arrangement is not necessarily the safest or most appropriate one.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Another Personal Experience: Helping My Elderly Neighbor</h2>

              <p className={pClass}>
                I had a very different experience with an elderly neighbor who was suffering from dementia and for whom I served under a power of attorney.
              </p>

              <p className={pClass}>
                I was able to manage his expenses, get him to his appointments and assist him in managing his affairs.
              </p>

              <p className={pClass}>
                I was also able to arrange for his funeral in advance, using his available savings to cover the expenses.
              </p>

              <p className={pClass}>
                Having the appropriate legal authority and access to his financial resources made it possible to assist him.
              </p>

              <p className={pClass}>
                This experience reinforced my belief in the importance of preparing for the possibility that, at some point in our lives, we may need someone else to help manage our affairs.
              </p>

              <p className={pClass}>
                A durable power of attorney, properly prepared estate planning documents and discussions about future care can make a considerable difference.
              </p>

              <p className={pClass}>
                An estate planning or elder law attorney can help establish these arrangements while the individual still has the necessary legal capacity.
              </p>

              <p className={pClass}>
                The <a href="https://www.nia.nih.gov/health/publication/legal-financial-planning" className={inlineLink} target="_blank" rel="noopener noreferrer">National Institute on Aging's planning guide</a> provides additional information about preparing for future financial, medical and personal care decisions.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Preparing Financially for the Possibility of Dementia</h2>

              <p className={pClass}>
                As a real estate broker, I frequently encounter older homeowners who expect the proceeds from selling their homes, combined with Social Security and savings, to cover their future living expenses.
              </p>

              <p className={pClass}>
                What concerns me is how often people underestimate the potential cost of long-term care.
              </p>

              <p className={pClass}>
                Consider someone paying $10,000 per month for memory care.
              </p>

              <div className="overflow-x-auto mb-5">
                <table className="w-full border-collapse text-left text-foreground text-[16px] md:text-lg">
                  <thead><tr><th scope="col" className="border-b border-border px-1.5 py-3 md:p-3 font-semibold">Length of Stay</th><th scope="col" className="border-b border-border px-1.5 py-3 md:p-3 font-semibold">Total Cost</th></tr></thead>
                  <tbody>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">1 year</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$120,000</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">2 years</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$240,000</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">3 years</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$360,000</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">4 years</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$480,000</td></tr>
                    <tr><th scope="row" className="border-b border-border px-1.5 py-3 md:p-3 font-medium">5 years</th><td className="border-b border-border px-1.5 py-3 md:p-3 md:whitespace-nowrap">$600,000</td></tr>
                  </tbody>
                </table>
              </div>

              <p className={pClass}>
                These figures assume the monthly rate remains unchanged and do not account for inflation or additional services.
              </p>

              <p className={pClass}>
                A homeowner may have accumulated substantial equity over several decades, only to discover how quickly those resources can be depleted by long-term care expenses.
              </p>

              <p className={pClass}>
                This is why I encourage families to use the <Link to="/cost-of-care-calculator" className={inlineLink}>Cost of Care Calculators</Link> before making major decisions concerning their home, retirement savings or inheritance plans.
              </p>

              <p className={pClass}>
                It is also important to understand whether a preferred community will continue providing care if a resident eventually needs Medicaid assistance.
              </p>

              <p className={pClass}>
                These conversations are much easier to have before a financial or medical crisis occurs.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Questions Every Family Should Ask Before Choosing Memory Care</h2>

              <ol className="list-decimal pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">
                <li>Does the provider have the appropriate license and dementia specialty designation?</li>
                <li>How much experience do management and staff have caring for individuals with dementia?</li>
                <li>How many caregivers are available during the day, overnight and on weekends?</li>
                <li>How are confusion, agitation and wandering handled?</li>
                <li>What services are included in the monthly fee?</li>
                <li>What circumstances will result in additional charges?</li>
                <li>How frequently do rates increase?</li>
                <li>Can the provider accommodate more advanced stages of dementia?</li>
                <li>Under what circumstances would a resident be required to move?</li>
                <li>Does the provider accept Medicaid, and under what conditions?</li>
                <li>How frequently does management communicate with family members?</li>
                <li>What do inspection reports reveal about the quality of care?</li>
              </ol>

              <p className={pClass}>
                Whenever possible, visit more than one community and make more than one visit before making a final decision.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>My Advice to Families</h2>

              <p className={pClass}>
                If you suspect that your mother or father may be developing dementia, do not ignore your concerns simply because having the conversation might be uncomfortable.
              </p>

              <p className={pClass}>
                I understand how difficult it can be, particularly when a parent refuses assistance or believes their children are trying to take away their independence.
              </p>

              <p className={pClass}>
                Approach the subject with patience and sensitivity. Discuss specific changes you have observed rather than immediately telling your parent that you believe they have dementia. Encourage them to speak with their physician.
              </p>

              <p className={pClass}>
                If I could go back in time, I would have made more of an effort to educate myself about dementia and set aside time to discuss my mother's future wishes with her.
              </p>

              <p className={pClass}>
                My sisters and I cannot change what happened, but perhaps sharing our experience will help another family recognize what is happening with their own parents.
              </p>

              <p className={pClass}>
                I know firsthand how difficult it can be to find the time when everyone is busy managing their own lives. Having these conversations earlier could save families a great deal of uncertainty, expense and heartache later.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Additional Resources</h2>

              <ul className="list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2">
                <li><Link to="/cost-of-care-calculator" className={inlineLink}>Cost of Care Calculators</Link></li>
                <li><Link to="/articles/senior-housing-costs" className={inlineLink}>Senior Housing Costs</Link></li>
                <li><Link to="/articles/how-to-choose-senior-housing" className={inlineLink}>How to Choose Senior Housing</Link></li>
                <li><Link to="/articles/aging-in-place" className={inlineLink}>Aging in Place</Link></li>
                <li><Link to="/afh-club/homes" className={inlineLink}>Adult Family Homes</Link></li>
                <li><Link to="/aging-life-care-managers" className={inlineLink}>Aging Life Care Managers</Link></li>
                <li><Link to="/senior-living-advisors" className={inlineLink}>Senior Living Advisors</Link></li>
                <li><Link to="/senior-move-managers" className={inlineLink}>Senior Move Managers</Link></li>
                <li><a href="https://www.alz.org/" className={inlineLink} target="_blank" rel="noopener noreferrer">Alzheimer's Association</a></li>
                <li><a href="https://www.dshs.wa.gov/adult-and-aging-services/getting-started-long-term-care/long-term-care-residential-options" className={inlineLink} target="_blank" rel="noopener noreferrer">Washington DSHS — Long-Term Care Residential Options</a></li>
              </ul>

              <p className={pClass}>
                <em>This article is intended for educational purposes. Medical, legal and financial decisions should be discussed with appropriately qualified professionals.</em>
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

export default MemoryCareCosts;
