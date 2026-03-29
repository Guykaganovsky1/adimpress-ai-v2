import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet Our AI Agent Team | Adimpress AI",
  description:
    "21 specialized AI marketing agents — SEO, content, paid ads, web dev, analytics, and more — working 24/7 to grow your business.",
  keywords: [
    "AI agent team",
    "marketing AI agents",
    "AI content writers",
    "SEO AI",
    "AI advertising agents",
  ],
  openGraph: {
    title: "Meet Our AI Agent Team | Adimpress AI",
    description:
      "21 specialized AI marketing agents — SEO, content, paid ads, web dev, analytics, and more — working 24/7.",
    url: "https://adimpress.ai/agents",
    siteName: "Adimpress AI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meet Our AI Agent Team | Adimpress AI",
    description:
      "21 specialized AI marketing agents working 24/7 for your growth.",
  },
  alternates: {
    canonical: "https://adimpress.ai/agents",
  },
};

const agents = [
  {
    id: 1,
    name: "Keyword Scout",
    role: "SEO",
    desc: "Finds the exact keywords your competitors are missing — the high-intent, low-competition phrases that drive real buyers to your site.",
    strength: "SurferSEO + Ahrefs + custom intent models",
  },
  {
    id: 2,
    name: "Content Strategist",
    role: "SEO/Content",
    desc: "Maps topic clusters and content gaps into a calendar that builds topical authority — the kind Google rewards with featured snippets.",
    strength: "Topic modeling + SERP analysis",
  },
  {
    id: 3,
    name: "Copywriter Pro",
    role: "Content",
    desc: "Writes ad copy, landing pages, and email sequences that sound like a human wrote them — because the training data makes sure they do.",
    strength: "Brand voice cloning + conversion psychology",
  },
  {
    id: 4,
    name: "Blog Architect",
    role: "Content",
    desc: "Researches and drafts 1,500–3,000 word SEO articles that actually answer search intent — no AI filler, no thin content that tanks your authority.",
    strength: "Deep research + entity optimization",
  },
  {
    id: 5,
    name: "Social Scheduler",
    role: "Social Media",
    desc: "Plans, drafts, and schedules content across Instagram, LinkedIn, and X — optimized for each platform&apos;s algorithm, not just the same post everywhere.",
    strength: "Platform-native content generation",
  },
  {
    id: 6,
    name: "Community Manager",
    role: "Social Media",
    desc: "Monitors mentions, responds to DMs and comments, and grows your community with genuine engagement — not generic auto-replies.",
    strength: "Sentiment analysis + personalized responses",
  },
  {
    id: 7,
    name: "Ad Campaign Builder",
    role: "Paid Ads",
    desc: "Structures and launches Google, Meta, and LinkedIn campaigns from scratch — audience targeting, creative briefs, and pixel setup done right the first time.",
    strength: "Audience intelligence + conversion tracking",
  },
  {
    id: 8,
    name: "Bid Optimizer",
    role: "Paid Ads",
    desc: "Adjusts bids in real time based on performance data. Turns off losers, doubles down on winners — all day, every day, without human bias.",
    strength: "Real-time bid logic + portfolio management",
  },
  {
    id: 9,
    name: "Creative Director",
    role: "Paid Ads",
    desc: "Generates ad creative concepts — headlines, hooks, visual variations — at the speed of a production house, for every platform and every audience segment.",
    strength: "Creative variation at scale + A/B orchestration",
  },
  {
    id: 10,
    name: "Landing Page Builder",
    role: "Web Dev",
    desc: "Designs and builds landing pages specifically for conversion — heatmap-informed layouts, urgency triggers, and zero-distraction flows that turn clicks into customers.",
    strength: "Conversion design + CRO best practices",
  },
  {
    id: 11,
    name: "Frontend Engineer",
    role: "Web Dev",
    desc: "Builds pixel-perfect, responsive sites with Next.js, React, and Tailwind — fast-loading, SEO-clean, and ready to ship.",
    strength: "Next.js 14 + TypeScript + performance optimization",
  },
  {
    id: 12,
    name: "Backend Architect",
    role: "Web Dev",
    desc: "Builds the APIs, databases, and server infrastructure that power complex web applications — scalable, secure, and documented.",
    strength: "Node.js + PostgreSQL + REST/GraphQL APIs",
  },
  {
    id: 13,
    name: "Email Strategist",
    role: "Email",
    desc: "Designs email flows — welcome sequences, abandoned cart, re-engagement — that move people through your funnel without spamming them.",
    strength: "Klaviyo + Kibo + behavioral segmentation",
  },
  {
    id: 14,
    name: "Funnel Analyst",
    role: "Analytics",
    desc: "Maps your entire sales funnel, identifies where people drop off, and recommends exactly what to fix — backed by data, not gut feel.",
    strength: "GA4 + Hotjar + funnel visualization",
  },
  {
    id: 15,
    name: "Data Dashboard",
    role: "Analytics",
    desc: "Builds real-time dashboards in Looker Studio so you always know your numbers — traffic, conversions, ROAS, and the metrics that actually matter to your business.",
    strength: "Looker Studio + BigQuery + automated reporting",
  },
  {
    id: 16,
    name: "Competitor Spy",
    role: "Research",
    desc: "Monitors competitor pricing, positioning, ad spend, and content strategy across every channel — so you&apos;re always one step ahead.",
    strength: "SEMrush + BuiltWith + social monitoring",
  },
  {
    id: 17,
    name: "Trend Spotter",
    role: "Research",
    desc: "Identifies emerging trends, viral content patterns, and market shifts before they go mainstream — so you can act early, not late.",
    strength: "Social listening + Google Trends + Reddit intelligence",
  },
  {
    id: 18,
    name: "CRO Specialist",
    role: "Conversion",
    desc: "Runs structured A/B tests on your pages, emails, and ads — implementing evidence-based improvements that compound over time.",
    strength: "VWO + Google Optimize + Bayesian testing",
  },
  {
    id: 19,
    name: "Reputation Manager",
    role: "PR",
    desc: "Monitors brand mentions and reviews across Google, Trustpilot, and social — handling crises and amplifying positive sentiment before it becomes a problem.",
    strength: "Mention + ReviewTrackers + crisis playbooks",
  },
  {
    id: 20,
    name: "Affiliate Coordinator",
    role: "Partnerships",
    desc: "Recruits, onboarding, and manages your affiliate and partnership program — tracking referrals, managing payouts, and optimizing for lifetime value.",
    strength: "Impact + Tapfiliates + partner lifecycle management",
  },
  {
    id: 21,
    name: "Campaign Orchestrator",
    role: "Management",
    desc: "Coordinates all other agents, manages workflows, and reports to you. The agent that makes sure everything ships on time and nothing falls through the cracks.",
    strength: "Full-team coordination + project management",
  },
];

const roleColors: Record<string, string> = {
  SEO: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "SEO/Content": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Content: "bg-green-500/10 text-green-400 border-green-500/20",
  "Social Media": "bg-pink-500/10 text-pink-400 border-pink-500/20",
  "Paid Ads": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "Web Dev": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Email: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Analytics: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  Research: "bg-teal-500/10 text-teal-400 border-teal-500/20",
  Conversion: "bg-red-500/10 text-red-400 border-red-500/20",
  PR: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  Partnerships: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Management: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
};

export default function AgentsPage() {
  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            The Agent <span className="gradient-text">Fleet</span>
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
            21 specialized AI agents, each an expert in their domain. Together, they run your entire marketing operation — coordinated, always-on, never tired.
          </p>
        </div>

        {/* Fleet Overview */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {[
            { label: "SEO & Content", count: 4, color: "text-blue-400" },
            { label: "Paid Ads", count: 3, color: "text-yellow-400" },
            { label: "Social Media", count: 2, color: "text-pink-400" },
            { label: "Web Dev", count: 3, color: "text-cyan-400" },
            { label: "Analytics & CRO", count: 3, color: "text-purple-400" },
            { label: "Research & PR", count: 2, color: "text-teal-400" },
            { label: "Management", count: 1, color: "text-indigo-400" },
            { label: "Partnerships", count: 1, color: "text-amber-400" },
          ].map((group) => (
            <div key={group.label} className="bg-zinc-900 border border-zinc-800 rounded-full px-4 py-1.5 text-sm">
              <span className={`font-semibold ${group.color}`}>{group.count}</span>
              <span className="text-zinc-400 ml-1.5">{group.label}</span>
            </div>
          ))}
        </div>

        {/* Agents Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {agents.map((agent) => {
            const colorClass =
              roleColors[agent.role] ?? "bg-zinc-800 text-zinc-400 border-zinc-700";
            return (
              <div
                key={agent.id}
                className="card hover:border-indigo-500/40 transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {String(agent.id).padStart(2, "0")}
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full border ${colorClass}`}
                  >
                    {agent.role}
                  </span>
                </div>
                <h3 className="font-semibold mb-1">{agent.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                  {agent.desc}
                </p>
                <div className="text-xs text-zinc-600 border-t border-zinc-800 pt-2">
                  <span className="text-zinc-500">Stack: </span>
                  <span>{agent.strength}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-br from-zinc-900 to-zinc-900/80 rounded-2xl border border-zinc-800 p-8 sm:p-12">
          <h2 className="text-2xl font-bold mb-3">
            Your team is ready to deploy.
          </h2>
          <p className="text-zinc-400 mb-6 max-w-md mx-auto">
            Tell us what you&apos;re working on and we&apos;ll assemble the right agent combination for your goals.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Talk to the Team
          </a>
        </div>
      </div>
    </div>
  );
}
