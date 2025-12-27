const timeline = [
  {
    title: "Frame outcomes",
    description:
      "Set intentions, quantify success metrics, and align stakeholders on velocity, constraints, and guardrails.",
    deliverables: ["North star & counter metrics", "Success radar visualization", "Risk heatmap"],
    eta: "Day 0"
  },
  {
    title: "Prototype & validate",
    description:
      "Pair with generative agents to co-design interfaces, data models, and workflows. Run hallway tests instantly.",
    deliverables: ["Interactive prototype", "UX research snippets", "Engineering dependency map"],
    eta: "Day 1-2"
  },
  {
    title: "Automate execution",
    description:
      "Wire up CI, QA, analytics, and documentation bots so every commit cascades into updates across the company.",
    deliverables: ["Autopilot scripts", "Ops dashboards", "Stakeholder digests"],
    eta: "Day 3-4"
  },
  {
    title: "Scale the loop",
    description:
      "Instrument the system for continuous learning with evaluation harnesses, red-team probes, and retention triggers.",
    deliverables: ["Experiment backlog", "Evaluation suite", "Learning cadence rituals"],
    eta: "Day 5+"
  }
];

export function Timeline() {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-950/60 p-10 shadow-lg shadow-slate-950/40">
      <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">Momentum timeline</h2>
      <p className="mt-3 max-w-2xl text-slate-300">
        Navigate a five-day sprint blueprint that aligns discovery, build, and rollout. Each phase
        syncs human judgment with autonomous agents.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {timeline.map((item, index) => (
          <article
            key={item.title}
            className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 p-6"
          >
            <span className="absolute right-6 top-6 text-5xl font-semibold text-slate-900/60">
              0{index + 1}
            </span>
            <div className="relative space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-950/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-200">
                {item.eta}
              </div>
              <h3 className="text-xl font-semibold text-slate-50">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{item.description}</p>
              <ul className="space-y-2 text-sm text-slate-200">
                {item.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-center gap-3 rounded-full border border-slate-800/80 bg-slate-950/60 px-3 py-2"
                  >
                    <span className="h-2 w-2 rounded-full bg-accent-500" />
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
