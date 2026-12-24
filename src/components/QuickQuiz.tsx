import { createContext, useContext, useState, type ReactNode } from "react";

/**
 * "Before you read" questions (Dec 24, 2026, David's idea): two or three true/false
 * or multiple-choice questions near the top of an article, so readers start the
 * article curious about what they don't know. Their picks are kept, and the answers
 * appear at the end of the article (QuizAnswers), with a short explanation each.
 * A reader can also open the answers right away from the top.
 *
 * Usage: wrap the article in <QuizProvider questions={...}>, put <QuizQuestions />
 * after the intro and <QuizAnswers /> near the end. Classes use an "rpp-qz-" prefix
 * (index.css overrides names containing card/tile/section/btn/cta).
 */

export interface QuizQuestion {
  q: string;
  options: string[];
  /** Index into options of the right answer. */
  answer: number;
  explain: string;
}

interface QuizState {
  questions: QuizQuestion[];
  picks: (number | null)[];
  pick: (qi: number, oi: number) => void;
}

const Ctx = createContext<QuizState | null>(null);

const CSS = `
.rpp-qz-box { border: 1px solid #d6d3d1; border-top: 3px solid #8F1A2B; border-radius: 12px; background: #fff; padding: 20px 20px 16px; margin: 28px 0; }
html body main .rpp-qz-box p.rpp-qz-kicker { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 14px !important; font-weight: 700 !important; letter-spacing: .05em; text-transform: uppercase; color: #8F1A2B !important; margin: 0 0 4px !important; }
html body main .rpp-qz-box p.rpp-qz-lead { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16.5px !important; line-height: 1.5 !important; color: #44403c !important; margin: 0 0 14px !important; }
html body main .rpp-qz-box p.rpp-qz-q { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 18px !important; font-weight: 700 !important; line-height: 1.4 !important; color: #142c52 !important; margin: 16px 0 8px !important; }
.rpp-qz-opts { display: flex; flex-direction: column; gap: 8px; }
html body main button.rpp-qz-opt.rpp-qz-opt { width: 100%; min-height: 48px; text-align: left; padding: 10px 14px; border: 1px solid #b8b2ab; border-radius: 10px; background: #fff; color: #1c1917; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16.5px !important; font-weight: 500; line-height: 1.35; cursor: pointer; }
html body main button.rpp-qz-opt.rpp-qz-opt[aria-pressed="true"] { border: 2px solid #1B3A6B; background: #eef2f8; font-weight: 700; color: #142c52; }
html body main button.rpp-qz-link.rpp-qz-link { margin-top: 14px; min-height: 44px; padding: 8px 0; background: transparent; border: 0; cursor: pointer; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16px !important; font-weight: 700; color: #1B3A6B; text-decoration: underline; text-underline-offset: 3px; }
html body main .rpp-qz-box p.rpp-qz-note { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 15.5px !important; color: #57534e !important; margin: 12px 0 0 !important; }
.rpp-qz-ans { border-top: 1px solid #ece8e3; padding: 12px 0 4px; }
.rpp-qz-ans:first-of-type { border-top: 0; }
html body main .rpp-qz-ans p.rpp-qz-verdict { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 15px !important; font-weight: 700 !important; margin: 4px 0 !important; }
html body main .rpp-qz-ans p.rpp-qz-explain { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16.5px !important; line-height: 1.55 !important; color: #44403c !important; margin: 4px 0 0 !important; }
`;

export function QuizProvider({ questions, children }: { questions: QuizQuestion[]; children: ReactNode }) {
  const [picks, setPicks] = useState<(number | null)[]>(questions.map(() => null));
  const pick = (qi: number, oi: number) => setPicks((p) => p.map((v, i) => (i === qi ? oi : v)));
  return (
    <Ctx.Provider value={{ questions, picks, pick }}>
      <style>{CSS}</style>
      {children}
    </Ctx.Provider>
  );
}

function AnswerList({ state }: { state: QuizState }) {
  return (
    <div>
      {state.questions.map((item, i) => {
        const p = state.picks[i];
        const right = p === item.answer;
        return (
          <div key={i} className="rpp-qz-ans">
            <p className="rpp-qz-q" style={{ marginTop: 4 }}>{item.q}</p>
            <p className="rpp-qz-verdict" style={{ color: p === null ? "#57534e" : right ? "#166534" : "#8F1A2B" }}>
              {p === null ? `Answer: ${item.options[item.answer]}` : right ? `You got it: ${item.options[item.answer]}` : `The answer: ${item.options[item.answer]}`}
            </p>
            <p className="rpp-qz-explain">{item.explain}</p>
          </div>
        );
      })}
    </div>
  );
}

export function QuizQuestions({ title = "Before you read" }: { title?: string }) {
  const state = useContext(Ctx);
  const [showNow, setShowNow] = useState(false);
  if (!state) return null;
  const answered = state.picks.filter((p) => p !== null).length;
  return (
    <div className="rpp-qz-box" role="group" aria-label="Quick questions before you read">
      <p className="rpp-qz-kicker">{title}</p>
      <p className="rpp-qz-lead">
        {state.questions.length} quick questions. Pick an answer, then read on: the answers are at the end.
      </p>
      {state.questions.map((item, qi) => (
        <div key={qi}>
          <p className="rpp-qz-q">{qi + 1}. {item.q}</p>
          <div className="rpp-qz-opts">
            {item.options.map((opt, oi) => (
              <button
                key={oi}
                type="button"
                data-nav-button
                className="rpp-qz-opt"
                aria-pressed={state.picks[qi] === oi}
                onClick={() => state.pick(qi, oi)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ))}
      {answered === state.questions.length && !showNow && (
        <p className="rpp-qz-note" aria-live="polite">All set. The answers are waiting at the end of the article.</p>
      )}
      {!showNow ? (
        <button type="button" data-nav-button className="rpp-qz-link" onClick={() => setShowNow(true)}>
          Show the answers now
        </button>
      ) : (
        <div style={{ marginTop: 12 }}>
          <AnswerList state={state} />
        </div>
      )}
    </div>
  );
}

export function QuizAnswers({ title = "How did you do?" }: { title?: string }) {
  const state = useContext(Ctx);
  if (!state) return null;
  return (
    <div className="rpp-qz-box" aria-label="Answers to the questions at the start">
      <p className="rpp-qz-kicker">{title}</p>
      <AnswerList state={state} />
    </div>
  );
}
