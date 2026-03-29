"use client";
import { useState } from "react";
import type { Metadata } from "next";

const faqs = [
  {
    q: "What is an AI marketing agency?",
    a: "An AI marketing agency deploys specialized AI agents that autonomously manage marketing channels — SEO, content, paid ads, and analytics — 24/7. Unlike traditional agencies, our AI agents act on real-time data without waiting for human direction, adjusting bids, rewriting copy, and identifying opportunities as they happen.",
  },
  {
    q: "How is an AI agency different from a traditional agency?",
    a: "Traditional agencies are limited by human bandwidth — one strategist juggling multiple clients. An AI agency like Adimpress runs 21 specialized agents simultaneously, each dedicated to a specific channel. This means faster execution, real-time optimization, and costs up to 80% lower than a traditional retainer.",
  },
  {
    q: "Can AI agents really handle my SEO and content?",
    a: "Yes. Our SEO and content agents handle keyword research, on-page optimization, blog writing, and link-building at a scale no human team can match. Each agent is trained on your brand voice, target keywords, and competitor data — and they improve continuously from performance feedback.",
  },
  {
    q: "How fast can you start?",
    a: "Most clients see their first AI-generated deliverable — a keyword map, content brief, or ad campaign structure — within 72 hours of kickoff. We start with a focused scope, not a months-long discovery phase.",
  },
  {
    q: "How much does marketing cost with Adimpress?",
    a: "SEO starts at $1,500/mo, paid ads from $2,000/mo, full-service from $5,000/mo. No bloated retainers. No hidden fees. You get dedicated specialists at a fraction of what a traditional agency charges for a fraction of the capability.",
  },
  {
    q: "What makes you different from other AI marketing agencies?",
    a: "We don&apos;t use AI as a buzzword. We built 21 specialized agents that work together as a team. Each agent is an expert in one domain — SEO, content, paid ads, analytics, web dev. They&apos;re orchestrated, not siloed.",
  },
  {
    q: "Do I get a human point of contact?",
    a: "Every client has a dedicated strategist who oversees the AI agent team, interprets results, and translates them into business terms. The agents do the execution; your strategist ensures strategy stays aligned with your goals.",
  },
  {
    q: "What industries do you work with?",
    a: "SaaS, fintech, eCommerce, local businesses, and AI startups. We&apos;ve proven ourselves in B2B and B2C across Southeast Asia, the US, and Europe.",
  },
  {
    q: "What&apos;s the minimum contract?",
    a: "Month-to-month on most services. No 12-month lock-ins. We earn your business every month through results, not contracts.",
  },
  {
    q: "How do I measure results?",
    a: "Real-time dashboards, weekly reports, monthly strategy calls. We track the metrics that matter to your business — traffic, leads, revenue impact — not vanity numbers.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [filter, setFilter] = useState("");

  const filtered = faqs.filter(
    (f) =>
      filter === "" ||
      f.q.toLowerCase().includes(filter.toLowerCase()) ||
      f.a.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="pt-24 pb-20">
      <section className="px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">Questions Answered</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-3 mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h1>
          <p className="text-zinc-400 text-lg mb-8">
            Everything you need to know about working with an AI marketing agency.
          </p>
          <input
            type="search"
            placeholder="Search questions..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full max-w-md mx-auto bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-zinc-500">
              No questions match your search. <button onClick={() => setFilter("")} className="text-indigo-400 hover:underline">Clear search</button>
            </div>
          ) : (
            filtered.map((faq, i) => (
              <div
                key={i}
                className="card border-zinc-800 hover:border-indigo-500/30 transition-all overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-semibold text-zinc-100 pr-4">{faq.q}</span>
                  <span className={`text-indigo-400 text-lg shrink-0 transition-transform ${openIndex === i ? "rotate-45" : ""}`}>+</span>
                </button>
                {openIndex === i && (
                  <div className="pb-5 text-zinc-400 text-sm leading-relaxed border-t border-zinc-800 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="card border-zinc-800 py-8">
            <h2 className="text-xl font-bold mb-3">Still have questions?</h2>
            <p className="text-zinc-400 text-sm mb-5">Can&apos;t find what you&apos;re looking for? Talk to us directly.</p>
            <a href="/contact" className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity text-sm">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
