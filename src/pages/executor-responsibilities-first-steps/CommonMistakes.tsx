import ExecutorSubPageLayout from "@/components/ExecutorSubPageLayout";
import { SubH2, P, UL, Divider } from "@/components/PlanningSubPageLayout";
import ArticleRecord from "@/components/ArticleRecord";
import { HUB_FOUNDER_NAME } from "@/data/featuredProfessionals";
import { EXECUTOR_MISTAKES } from "@/data/commonExecutorMistakes";

const DISCLAIMER =
  "The information on this page is for general guidance only and does not constitute legal, tax, or financial advice. Please consult a licensed Washington State probate attorney for guidance specific to your situation.";

const CommonMistakes = () => (
  <ExecutorSubPageLayout
    seoTitle="Common Executor Mistakes — and How to Avoid Them | Real Property Planning"
    seoDescription="Most executor mistakes are avoidable. Here are the ones that trip people up most often — and what to do instead."
    canonicalPath="/executor-responsibilities-first-steps/common-mistakes"
    breadcrumbName="Common Executor Mistakes"
    bandTitle={EXECUTOR_MISTAKES.title}
    disclaimer={DISCLAIMER}
  >
    <P><em>{EXECUTOR_MISTAKES.subtitle}</em></P>
    <P><strong>By {HUB_FOUNDER_NAME}, Founder of Real Property Planning and Washington State Real Estate Broker</strong></P>
    {EXECUTOR_MISTAKES.opening.map((paragraph) => <P key={paragraph}>{paragraph}</P>)}
    {EXECUTOR_MISTAKES.sections.map((section) => (
      <div key={section.heading}>
        <Divider />
        <SubH2>{section.heading}</SubH2>
        {section.paragraphs.map((paragraph) => <P key={paragraph}>{paragraph}</P>)}
        {section.warning && <P><strong>{section.warning}</strong></P>}
        {section.listIntro && <P>{section.listIntro}</P>}
        {section.bullets && (
          <UL>
            {section.bullets.map((bullet) => (
              <li key={bullet.text}>{bullet.label && <><strong>{bullet.label}:</strong>{" "}</>}{bullet.text}</li>
            ))}
          </UL>
        )}
        {section.closing?.map((paragraph) => <P key={paragraph}>{paragraph}</P>)}
        {section.emphasis && <P><strong>{section.emphasis}</strong></P>}
      </div>
    ))}
    <ArticleRecord />
  </ExecutorSubPageLayout>
);

export default CommonMistakes;
