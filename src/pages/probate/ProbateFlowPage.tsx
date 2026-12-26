import FlowBranchPage from "@/components/flow/FlowBranchPage";
import ProbateFlowChart from "@/components/probate/ProbateFlowChart";
import { FLOW_BY_SLUG, FLOW_BASE, DEADLINES_PATH } from "@/data/probateFlow";
import ExecutorNotActing from "@/components/guides/ExecutorNotActing";
import RemodelWorthCallout from "@/components/RemodelWorthCallout";

/**
 * One box of the probate flow chart (Oct 1, 2026). Words live in
 * src/data/probateFlow.ts; the layout is shared with the AFH guide
 * (src/components/flow/FlowBranchPage.tsx).
 */
export default function ProbateFlowPage({ slug }: { slug: string }) {
  return (
    <FlowBranchPage
        bylineContext="estate"
      page={FLOW_BY_SLUG[slug]}
      base={FLOW_BASE}
      guideName="Washington State Probate Guide"
      chart={<ProbateFlowChart current={slug} />}
      reference={{ label: "Deadlines & key rules", href: DEADLINES_PATH }}
      glossary={{ label: "glossary", href: "/probate-glossary" }}
      accent="#25597e"
      heroBg="#f5f2ec"
      extra={slug === "heir" ? <ExecutorNotActing /> : slug === "selling-the-house" ? <div style={{ padding: "0 16px" }}><RemodelWorthCallout /></div> : undefined}
      disclaimer="General information, not legal advice. If you need an attorney, choose one yourself and confirm their license at wsba.org."
    />
  );
}
