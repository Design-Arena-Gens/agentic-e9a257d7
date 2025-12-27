import { WaveIcon } from "./icons";

const signals = [
  {
    label: "Build-to-learn velocity",
    stats: "6x faster",
    detail: "Teams move from idea to internal pilot within 48h instead of two-week sprint cycles."
  },
  {
    label: "Automation coverage",
    stats: "72%",
    detail: "Core rituals (QA, reporting, comms) are agent-assisted with human approval lanes."
  },
  {
    label: "Decision confidence",
    stats: "+34%",
    detail: "Leaders report sharper context through living docs, debiased summaries, and real-time alerts."
  }
];

const proofPoints = [
  "Founding teams compress MVP launch to <1 week with AI scaffolding.",
  "Ops teams keep 100% visibility on blockers using autonomous digests.",
  "Product leads iterate user journeys daily with research playback loops."
];

export function InsightsSection() {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-950/70 p-10 shadow-lg shadow-slate-950/40">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/70 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200">
            <WaveIcon className="h-4 w-4 text-accent-200" />
            Observable wins
          </div>
          <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">
            Proof that agentic workflows compound
          </h2>
          <p className="text-slate-300">
            Mix automated copilots with curated human checkpoints to create momentum loops. Below
            are signals teams see after shipping with this stack.
          </p>
          <ul className="space-y-3 text-sm text-slate-300">
            {proofPoints.map((point) => (
              <li
                key={point}
                className="flex gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3"
              >
                <span className="mt-1 h-2 w-2 flex-none rounded-full bg-accent-500" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4">
          {signals.map((signal) => (
            <div
              key={signal.label}
              className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-inner shadow-slate-950/60"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                {signal.label}
              </p>
              <p className="mt-2 text-4xl font-semibold text-accent-100">{signal.stats}</p>
              <p className="mt-3 text-sm text-slate-300">{signal.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
