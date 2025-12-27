import { Hero } from "@/components/hero";
import { TracksSection } from "@/components/tracks-section";
import { Playground } from "@/components/playground";
import { Timeline } from "@/components/timeline";
import { InsightsSection } from "@/components/insights-section";
import { FAQSection } from "@/components/faq";

export default function Page() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-6 py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[-1] h-[480px] bg-[radial-gradient(circle_at_top,_rgba(8,145,178,0.35),_transparent_65%)] blur-3xl" />
      <Hero />
      <TracksSection />
      <Playground />
      <Timeline />
      <InsightsSection />
      <FAQSection />
      <footer className="flex flex-col gap-3 rounded-3xl border border-slate-800 bg-slate-950/80 p-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>&copy; {new Date().getFullYear()} Agentic Momentum Lab. All rights reserved.</p>
        <p className="text-slate-500">
          Built with Next.js, Tailwind, and a team of tireless autonomous co-builders.
        </p>
      </footer>
    </main>
  );
}
