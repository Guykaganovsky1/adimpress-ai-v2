import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Adimpress AI — The AI-First Marketing Agency",
  description: "We built 21 specialized AI agents to deliver marketing at machine speed. Learn about our approach and why we're different.",
};

const stats = [
  { value: "21", label: "AI Agents" },
  { value: "3+", label: "Years Building" },
  { value: "50+", label: "Projects Delivered" },
  { value: "98%", label: "Client Retention" },
];

const approach = [
  {
    icon: "🎯",
    title: "Specialists, Not Generalists",
    body: "Most agencies hire generalists who do a bit of everything. We built specialists that do ONE thing perfectly — 21 agents, each an expert in SEO, content, paid ads, web dev, or analytics.",
  },
  {
    icon: "📊",
    title: "Results, Not Hours",
    body: "Traditional agencies bill 40 hours and deliver 10. We measure by outcomes: traffic growth, lead volume, ROAS improvement. You pay for results, not activity.",
  },
  {
    icon: "⚡",
    title: "72-Hour Deploy",
    body: "Most agencies take weeks to brief. We deploy your first AI-generated deliverable within 72 hours of kickoff. No months-long discovery phases.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">About Adimpress</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mt-4 mb-6 leading-tight">
            We Built the Marketing Agency
            <br />
            <span className="gradient-text">We&apos;d Always Wanted.</span>
          </h1>
          <p className="text-zinc-400 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            Traditional agencies are too slow, too expensive, too generic. We spent 3 years building 21 specialized AI agents that deliver marketing at machine speed — for a fraction of what agencies charge.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-900/80 rounded-3xl border border-zinc-800 p-8 sm:p-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-4xl sm:text-5xl font-extrabold gradient-text">{s.value}</div>
                  <div className="text-zinc-500 text-sm mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-4xl mx-auto">
          <div className="card border-zinc-800">
            <h2 className="text-2xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-zinc-400 leading-relaxed">
              <p>
                We started Adimpress because we were tired of agencies that promised the world and delivered mediocrity. As founders and growth operators, we&apos;d worked with dozens of agencies — the retainer traps, the 6-week discovery phases, the monthly PDFs that told us what we already knew.
              </p>
              <p>
                So we did something different. We spent 3 years building 21 specialized AI agents — each one trained on a specific marketing domain, each one capable of executing at 10x human speed. Not AI tools. Not chatbots. Real agents that can research, create, optimize, and report — autonomously.
              </p>
              <p>
                Today we run campaigns for SaaS companies, fintech startups, and eCommerce brands — from our base in Koh Phangan, Thailand. And we deliver in days what used to take agencies months.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">Our Approach</h2>
            <p className="text-zinc-400 mt-3 max-w-xl mx-auto">How we&apos;re different from every other agency you&apos;ve worked with.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {approach.map((a) => (
              <div key={a.title} className="card hover:border-indigo-500/30 transition-all">
                <div className="text-4xl mb-4">{a.icon}</div>
                <h3 className="text-lg font-semibold mb-3">{a.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-4xl mx-auto">
          <div className="card border-zinc-800 flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl font-bold text-white shrink-0">
              G
            </div>
            <div>
              <h3 className="text-xl font-bold">Guy Kaganovsky</h3>
              <p className="text-indigo-400 text-sm mb-3">Founder, Adimpress AI</p>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Building the marketing agency I always wanted to work with. AI-first, results-obsessed, based in Koh Phangan, Thailand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to work with an AI-first agency?</h2>
          <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
            Tell us what you&apos;re building. We&apos;ll show you exactly how our agent team will accelerate it.
          </p>
          <Link href="/contact" className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3.5 rounded-xl font-semibold hover:opacity-90 transition-opacity">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
