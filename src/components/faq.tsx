const faqs = [
  {
    question: "How agentic is this workflow?",
    answer:
      "It balances autonomy with human oversight. Agents propose actions, draft artifacts, and monitor signals. You approve, redirect, or intervene at key checkpoints."
  },
  {
    question: "Do we need a dedicated AI team?",
    answer:
      "No. Start with an existing squad. The templates include onboarding guides, prompt ops best practices, and ready-to-use automations."
  },
  {
    question: "Can we plug in our stack?",
    answer:
      "Yes. Integrations use API-first connectors and low-config webhooks. Bring your tools—Linear, Notion, Slack, Figma, GitHub—and wire them in."
  },
  {
    question: "How do we measure success?",
    answer:
      "We provide a metrics framework tracking speed, quality, and confidence. The dashboards benchmark you against high-performing teams."
  }
];

export function FAQSection() {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-10 shadow-lg shadow-slate-950/30">
      <div className="space-y-4">
        <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">Common questions</h2>
        <p className="text-slate-300">
          Straight answers about adopting agentic flows—no fluff, just operational clarity.
        </p>
      </div>
      <dl className="mt-8 grid gap-4 md:grid-cols-2">
        {faqs.map((faq) => (
          <div
            key={faq.question}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-accent-500/60 hover:shadow-lg hover:shadow-accent-500/20"
          >
            <dt className="text-lg font-semibold text-slate-50">{faq.question}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-slate-300">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
