"use client";

import Link from "next/link";
import { ArrowRightIcon } from "./icons";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 p-10 shadow-2xl shadow-slate-950/30">
      <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-accent-600/40 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-purple-600/40 blur-3xl" />
      <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="inline-flex items-center rounded-full border border-accent-500/40 bg-accent-500/10 px-3 py-1 text-sm font-semibold uppercase tracking-wide text-accent-100">
            Possibility Map
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-tight text-slate-50 md:text-5xl">
            What you can do with an agentic workspace
          </h1>
          <p className="text-lg text-slate-300">
            Explore a catalog of high-impact actions—from rapid prototyping and research sprints to
            orchestrated automations—that you can start today. Each track is crafted for momentum,
            clarity, and measurable outcomes.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#tracks"
              className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-accent-600"
            >
              See actionable tracks
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <Link
              href="#playground"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Try idea playground
            </Link>
          </div>
        </motion.div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="dot-grid h-full rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur">
            <ul className="space-y-4 text-sm text-slate-200">
              <li className="rounded-2xl bg-slate-950/40 p-4 shadow-inner shadow-slate-950/50">
                <p className="font-semibold text-accent-100">Prototype faster</p>
                <p className="text-slate-400">Spin up MVPs, landing pages, and dashboards in hours.</p>
              </li>
              <li className="rounded-2xl bg-slate-950/40 p-4 shadow-inner shadow-slate-950/50">
                <p className="font-semibold text-purple-200">Ship smarter</p>
                <p className="text-slate-400">
                  Automate CI, quality gates, and performance reviews with one command.
                </p>
              </li>
              <li className="rounded-2xl bg-slate-950/40 p-4 shadow-inner shadow-slate-950/50">
                <p className="font-semibold text-emerald-200">Scale reliably</p>
                <p className="text-slate-400">
                  Align documentation, product updates, and stakeholder reporting in one stream.
                </p>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
