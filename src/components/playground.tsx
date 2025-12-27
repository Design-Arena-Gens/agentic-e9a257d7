"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { SparkIcon } from "./icons";

const intents = [
  {
    id: "launch",
    label: "Launch something new",
    teaser: "Idea-to-launch autopilot for greenfield initiatives."
  },
  { id: "scale", label: "Scale what's working", teaser: "Double down on validated bets without chaos." },
  {
    id: "transform",
    label: "Rebuild how we operate",
    teaser: "Re-architect workflows, documentation, and transparency."
  }
] as const;

const accelerators: Record<
  (typeof intents)[number]["id"],
  Array<{ name: string; description: string; effort: "Low" | "Medium" | "High" }>
> = {
  launch: [
    {
      name: "AI Pair Studio",
      description:
        "Spec, scaffold, and iterate on product surfaces with multi-agent critique, Figma generation, and code exports.",
      effort: "Medium"
    },
    {
      name: "Signal Scout",
      description:
        "Monitor market, research, and competitor movements with real-time summaries piped into your workspace.",
      effort: "Low"
    },
    {
      name: "Momentum Journal",
      description:
        "Daily auto-generated executive brief that captures decisions, blockers, and bold moves for the next 7 days.",
      effort: "Low"
    }
  ],
  scale: [
    {
      name: "Growth Synthesizer",
      description:
        "Translate user research, support logs, and analytics into prioritized growth experiments with ready-made assets.",
      effort: "Medium"
    },
    {
      name: "Ops Radar",
      description:
        "Realtime quality gates across engineering, design, and GTM with automated escalation paths and fixes.",
      effort: "High"
    },
    {
      name: "Narrative Engine",
      description:
        "Auto-produce release notes, changelogs, and customer comms tuned to each segment based on live telemetry.",
      effort: "Low"
    }
  ],
  transform: [
    {
      name: "Workflow Refactor",
      description:
        "Audit systems, map dependencies, and ship orchestrated migrations with staged rollouts and fallback plans.",
      effort: "High"
    },
    {
      name: "Knowledge Atlas",
      description:
        "Auto-organize institutional knowledge; convert scattered docs into living playbooks with version tracking.",
      effort: "Medium"
    },
    {
      name: "Bridge Builder",
      description:
        "Synthesize cross-functional inputs, align incentives, and craft shared KPIs that keep teams in lockstep.",
      effort: "Medium"
    }
  ]
};

export function Playground() {
  const [selectedIntent, setSelectedIntent] = useState<(typeof intents)[number]["id"]>("launch");

  const focusItems = useMemo(() => accelerators[selectedIntent], [selectedIntent]);

  return (
    <section
      id="playground"
      className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-10 shadow-lg shadow-slate-950/40"
    >
      <div className="absolute inset-0 opacity-40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(6,182,212,0.25),_transparent_60%)]" />
      </div>
      <div className="relative space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">Idea Playground</h2>
            <p className="text-slate-300">
              Select your intent to surface ready-to-run accelerators. Each package includes starter
              prompts, automation recipes, and success metrics.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
            <SparkIcon className="h-4 w-4 text-amber-300" />
            Adaptive suggestions
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div className="space-y-4">
            {intents.map((intent) => {
              const isActive = selectedIntent === intent.id;
              return (
                <button
                  key={intent.id}
                  onClick={() => setSelectedIntent(intent.id)}
                  className={cn(
                    "w-full rounded-2xl border px-5 py-4 text-left transition",
                    isActive
                      ? "border-accent-500 bg-accent-500/20 text-accent-50 shadow-lg shadow-accent-500/30"
                      : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-600 hover:text-slate-100"
                  )}
                >
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                    {intent.label}
                  </p>
                  <p className="mt-2 text-sm text-slate-200">{intent.teaser}</p>
                </button>
              );
            })}
          </div>
          <div className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-950/50 p-6 shadow-inner shadow-slate-950/60">
            <p className="text-sm font-semibold uppercase tracking-wide text-accent-100">
              Recommended accelerators
            </p>
            <div className="space-y-4">
              {focusItems.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-accent-500/70 hover:shadow-lg hover:shadow-accent-500/20"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-slate-50">{item.name}</h3>
                    <span className="rounded-full border border-slate-700/70 px-3 py-1 text-xs font-semibold text-slate-300">
                      {item.effort} effort
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{item.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
                    <span className="rounded-full border border-slate-800 px-3 py-1">
                      Launch toolkit
                    </span>
                    <span className="rounded-full border border-slate-800 px-3 py-1">
                      Auto documentation
                    </span>
                    <span className="rounded-full border border-slate-800 px-3 py-1">
                      Impact metrics
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
