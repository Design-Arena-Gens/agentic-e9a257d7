import { SparkIcon, TargetIcon } from "./icons";
import { cn } from "@/lib/utils";

const tracks = [
  {
    id: "prototype",
    title: "Prototype Launchpad",
    outcome: "Ship a validated MVP in 48 hours",
    description:
      "Generate wireframes, refine user flows, scaffold code, and integrate feedback loops with automated QA.",
    phases: [
      "Generate product narrative & user stories",
      "Auto-create Next.js scaffolding and connect data mocks",
      "Run accessibility + performance audit before hand-off"
    ],
    color: "from-accent-500/40 to-emerald-500/40"
  },
  {
    id: "growth",
    title: "Growth Intelligence Loop",
    outcome: "Optimize activation & retention in real time",
    description:
      "Capture analytics events, generate growth experiments, and orchestrate test-kill-iterate cadences.",
    phases: [
      "Model north-star metrics & surface blockers",
      "Launch multi-channel experiment playbooks",
      "Summarize learnings, auto-update dashboards & docs"
    ],
    color: "from-purple-500/40 to-blue-500/40"
  },
  {
    id: "ops",
    title: "Operational Autopilot",
    outcome: "Automate coordination across teams",
    description:
      "Sync standups, status updates, and risk alerts while keeping humans in the loop with curated briefs.",
    phases: [
      "Translate strategy into week-by-week execution plan",
      "Create multi-agent monitors for risks & blockers",
      "Broadcast digests tailored to execs, managers, makers"
    ],
    color: "from-rose-500/40 to-amber-500/40"
  }
];

export function TracksSection() {
  return (
    <section id="tracks" className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">Actionable tracks</h2>
          <p className="text-slate-400">
            Each track is a guided flow with guardrails, automations, and templates so you can apply
            agentic workflows immediately.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/70 px-4 py-2 text-sm text-slate-300">
          <SparkIcon className="h-4 w-4 text-amber-300" />
          9 curated phases across 3 domains
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {tracks.map((track) => (
          <article
            key={track.id}
            className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40 transition hover:-translate-y-1 hover:border-accent-500/60"
          >
            <div
              className={cn(
                "absolute inset-0 opacity-0 transition group-hover:opacity-100",
                "bg-gradient-to-br",
                track.color
              )}
            />
            <div className="relative space-y-4">
              <h3 className="text-xl font-semibold text-slate-50">{track.title}</h3>
              <p className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-950/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-200">
                <TargetIcon className="h-4 w-4 text-accent-100" />
                {track.outcome}
              </p>
              <p className="text-sm leading-relaxed text-slate-300">{track.description}</p>
              <ul className="space-y-2 text-sm text-slate-200">
                {track.phases.map((phase, idx) => (
                  <li
                    key={phase}
                    className="flex items-start gap-3 rounded-2xl bg-slate-950/50 p-3 backdrop-blur"
                  >
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-slate-700/70 bg-slate-900 text-xs font-semibold text-slate-200">
                      {idx + 1}
                    </span>
                    <p className="flex-1 text-slate-300">{phase}</p>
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
