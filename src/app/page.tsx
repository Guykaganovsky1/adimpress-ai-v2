import Hero from "@/components/Hero";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agentic AI Marketing Agency | Digital Marketing AI Agents — Adimpress",
  description:
    "Adimpress is an agentic AI marketing agency delivering AI digital marketing agents for SEO, content, and paid ads. 21 specialized agents working 24/7. Book a free strategy call.",
  keywords: [
    "agentic marketing agency",
    "digital marketing ai agentic agency",
    "AI marketing agency",
    "AI digital marketing agents",
    "AI marketing agents",
    "SEO services",
    "content marketing automation",
    "paid ads AI",
    "marketing automation agency",
  ],
  openGraph: {
    title: "Agentic AI Marketing Agency | Adimpress — 21 AI Agents, 24/7",
    description:
      "AI-powered agentic marketing agency. 21 specialized AI digital marketing agents handling SEO, content, paid ads and web development — always on, always learning.",
    url: "https://adimpress.ai/",
    siteName: "Adimpress AI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic AI Marketing Agency | Adimpress",
    description:
      "AI-powered agentic marketing agency. 21 specialized AI digital marketing agents handling SEO, content, paid ads 24/7.",
  },
  alternates: {
    canonical: "https://adimpress.ai/",
  },
};

const features = [
  {
    title: "SEO & Organic Search",
    description: "We reverse-engineer what your competitors are missing — keyword gaps, content opportunities, and technical fixes that compound over time.",
    icon: "🔍",
  },
  {
    title: "Content at Machine Speed",
    description: "Your blog, your email sequences, your ad copy — written by specialists who know your brand voice and ship 10x faster than any human writer.",
    icon: "✍️",
  },
  {
    title: "Paid Campaigns That Actually Scale",
    description: "Google, Meta, LinkedIn — managed by agents that adjust bids in real time, kill underperformers instantly, and double down on winners.",
    icon: "📈",
  },
  {
    title: "Websites Built to Convert",
    description: "From landing pages to full SaaS platforms. Clean code, fast load times, and designs that turn visitors into paying customers.",
    icon: "🌐",
  },
  {
    title: "Full-Funnel Strategy",
    description: "We map every touchpoint from first impression to closed deal — then plug the leaks with targeted automation and retargeting.",
    icon: "🎯",
  },
  {
    title: "21 AI Agents. 24/7. Always On.",
    description: "No sick days. No creative blocks. No slow turnaround. Our fleet runs continuously, learning and improving every single day.",
    icon: "🤖",
  },
];

const whyItems = [
  {
    headline: "We Ship in Days, Not Months",
    body: "Traditional agencies spend weeks in discovery. We have the frameworks, templates, and AI agents ready to go from brief to live in days. Most clients see their first deliverable within 72 hours.",
  },
  {
    headline: "A Fraction of Agency Costs",
    body: "No bloated retainers. No teams you don't need. You get dedicated specialists —Keyword Scout, Blog Architect, CRO Specialist — only when you need them, at a fraction of what a traditional agency charges.",
  },
  {
    headline: "Built for Southeast Asia",
    body: "We know the Thai and SEA market. The speed expectations, the relationship dynamics, the mobile-first behavior. Our strategies are calibrated for how this region actually moves.",
  },
];

const faqItems = [
  {
    q: "What does an agentic AI marketing agency actually do?",
    a: "An agentic AI marketing agency deploys specialized AI digital marketing agents that autonomously manage channels — SEO, content, paid ads, and analytics — 24/7. Unlike traditional agencies, our AI agents act on real-time data without waiting for human direction, adjusting bids, rewriting copy, and identifying opportunities as they happen.",
  },
  {
    q: "How is an AI marketing agency different from a traditional agency?",
    a: "Traditional agencies are limited by human bandwidth — one strategist juggling multiple clients. An AI digital marketing agency like Adimpress runs 21 specialized agents simultaneously, each dedicated to a specific channel or task. This means faster execution, real-time optimization, and costs up to 80% lower than a traditional retainer.",
  },
  {
    q: "Can AI agents really handle my SEO and content?",
    a: "Yes. Our SEO and content agents handle keyword research, on-page optimization, blog writing, and link-building at a scale no human team can match. Each agent is trained on your brand voice, target keywords, and competitor data — and they improve continuously from performance feedback loops.",
  },
  {
    q: "What's the onboarding process?",
    a: "Most clients see their first AI-generated deliverable — a keyword map, content brief, or ad campaign structure — within 72 hours of kickoff. We start with a focused scope (e.g., 'rank for X keywords' or 'reduce CPA on Meta by 30%'), not a months-long discovery phase.",
  },
  {
    q: "Do I get a human point of contact?",
    a: "Every client has a dedicated strategist who oversees the AI agent team, interprets results, and translates them into business terms. The agents do the execution; your strategist ensures the strategy stays aligned with your goals.",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Adimpress AI",
            description:
              "Agentic AI marketing agency deploying 21 specialized AI digital marketing agents for SEO, content, paid advertising, and web development — serving clients globally from Koh Phangan, Thailand.",
            url: "https://adimpress.ai",
            logo: "https://adimpress.ai/logo.png",
            email: "hello@adimpress.ai",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Koh Phangan",
              addressRegion: "Surat Thani",
              addressCountry: "TH",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: "9.7167",
              longitude: "100.0333",
            },
            priceRange: "$$",
            serviceType: [
              "Digital Marketing",
              "AI Marketing Agency",
              "SEO Services",
              "Content Marketing",
              "Web Development",
              "Paid Advertising",
            ],
            areaServed: "Worldwide",
            contactPoint: {
              "@type": "ContactPoint",
              email: "hello@adimpress.ai",
              contactType: "customer service",
              availableLanguage: ["English", "Thai"],
            },
            sameAs: [],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }),
        }}
      />

      <Hero />

      {/* Services Overview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Marketing That Moves as Fast as You Do
            </h2>
            <p className="text-zinc-400 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              Every channel. Every funnel stage. Every piece of content — all orchestrated by AI agents who never drop the ball.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="card group hover:border-indigo-500/40 transition-all duration-300">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-indigo-400 transition-colors">
                  {f.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              See all services
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Adimpress */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Why Businesses Choose Adimpress
            </h2>
            <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
              Not another agency with a Slack channel and a monthly report. A dedicated AI agentic marketing team built around your growth.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {whyItems.map((item) => (
              <div key={item.headline} className="card border-zinc-800 hover:border-indigo-500/30 transition-all">
                <h3 className="text-xl font-semibold mb-4 gradient-text">{item.headline}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Frequently Asked Questions
            </h2>
            <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
              Common questions about working with an AI marketing agency.
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="card border-zinc-800 hover:border-indigo-500/30 transition-all">
                <h3 className="text-lg font-semibold mb-3 text-zinc-100">
                  {item.q}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              Still have questions? Talk to us
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>


      {/* Client Logo Strip */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-zinc-800/50">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-zinc-500 text-xs uppercase tracking-widest mb-8">
            Trusted by forward-thinking brands in SaaS, Fintech & eCommerce
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {["TechFlow", "NovaBrand", "DataPulse", "CloudScale", "MarketIQ", "GrowthLabs"].map((name) => (
              <span key={name} className="text-zinc-600 text-lg font-semibold tracking-tight hover:text-zinc-400 transition-colors cursor-default">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">Simple Process</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3">How It Works</h2>
            <p className="text-zinc-400 mt-3 max-w-xl mx-auto">From brief to live in 72 hours. Here&apos;s how our AI agent team takes over your marketing.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { step: "01", icon: "💬", title: "Brief Us", body: "Tell us your goals, competitors, and budget in 10 minutes. No 50-question discovery form. Just a focused conversation about what you want to achieve." },
              { step: "02", icon: "🚀", title: "We Deploy", body: "Our AI agents research, build your strategy, and produce your first deliverable within 72 hours. You don&apos;t wait months — you see results in days." },
              { step: "03", icon: "📈", title: "You Scale", body: "Watch your marketing compound while our agents optimize 24/7. Real-time dashboards. Weekly reports. Monthly strategy calls. You focus on your business." },
            ].map((item) => (
              <div key={item.step} className="card border-zinc-800 hover:border-indigo-500/30 transition-all text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-5xl font-extrabold gradient-text mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">What Clients Say</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3">Real Feedback. Real Results.</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { name: "Sarah Chen", title: "CMO", company: "TechFlow", quote: "They built our entire content engine in a week. We went from 0 to 50,000 monthly visitors in 4 months. The AI agents are genuinely impressive.", color: "from-indigo-500 to-purple-500" },
              { name: "Marcus Reid", title: "Founder", company: "DataPulse", quote: "Finally an agency that ships. Our Google Ads ROAS went from 1.2x to 4.7x in 60 days. Three human agencies failed to do this in 6 months.", color: "from-cyan-500 to-blue-500" },
              { name: "Priya Sharma", title: "Head of Growth", company: "NovaBrand", quote: "The AI agents caught a technical SEO issue that 3 human agencies missed. These things are scary good. Paid dependency dropped 35% in 90 days.", color: "from-emerald-500 to-teal-500" },
            ].map((t) => (
              <div key={t.name} className="card border-zinc-800 hover:border-indigo-500/30 transition-all flex flex-col">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm mb-4`}>
                  {t.name[0]}
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed mb-4 flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="border-t border-zinc-800 pt-4">
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-zinc-500 text-xs">{t.title}, {t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="card border-zinc-800 overflow-hidden p-0">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 sm:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-white/60 text-xs uppercase tracking-wider">Featured Case Study</span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">TechFlow SaaS</h3>
                </div>
                <span className="text-white/60 text-sm font-medium bg-white/10 px-3 py-1.5 rounded-full">B2B SaaS</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Challenge</p>
                    <p className="text-white/80 text-sm">Zero organic traffic. 1.2x Google Ads ROAS. CAC killing growth.</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Solution</p>
                    <p className="text-white/80 text-sm">SEO content engine + paid campaign restructure by Adimpress AI agents.</p>
                  </div>
                  <Link href="/case-studies" className="inline-flex items-center gap-2 text-white text-sm font-semibold hover:underline">
                    Read full case study →
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center bg-white/10 rounded-xl p-3">
                    <div className="text-2xl font-extrabold text-white">50K+</div>
                    <div className="text-white/60 text-xs mt-1">Monthly Visitors</div>
                  </div>
                  <div className="text-center bg-white/10 rounded-xl p-3">
                    <div className="text-2xl font-extrabold text-white">4.7x</div>
                    <div className="text-white/60 text-xs mt-1">ROAS</div>
                  </div>
                  <div className="text-center bg-white/10 rounded-xl p-3">
                    <div className="text-2xl font-extrabold text-white">62%</div>
                    <div className="text-white/60 text-xs mt-1">CAC Reduced</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">Why Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3">Us vs. Traditional Agencies</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-700">
                  <th className="text-left py-4 pr-4 font-semibold text-zinc-400"></th>
                  <th className="text-center py-4 px-4 font-bold gradient-text">Adimpress AI</th>
                  <th className="text-center py-4 px-4 font-semibold text-zinc-500">Traditional Agency</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Speed to First Deliverable", "72 hours", "4–8 weeks"],
                  ["Team Structure", "21 specialized AI agents", "2–3 generalists"],
                  ["Availability", "24/7 always on", "Business hours only"],
                  ["Monthly Cost", "From $1,500/mo", "$5,000–$15,000/mo"],
                  ["Reporting", "Real-time dashboards", "Monthly PDF reports"],
                  ["Contract", "Month-to-month", "12-month lock-ins"],
                  ["Optimization", "Real-time, AI-driven", "Manual, periodic"],
                ].map(([label, us, them]) => (
                  <tr key={label} className="border-b border-zinc-800/50">
                    <td className="py-4 pr-4 text-zinc-400 font-medium">{label}</td>
                    <td className="py-4 px-4 text-center text-white font-medium bg-indigo-950/30 rounded-tbl-cell">{us}</td>
                    <td className="py-4 px-4 text-center text-zinc-500">{them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Outpace Your Market?
          </h2>
          <p className="text-zinc-400 text-lg mb-8 leading-relaxed max-w-xl mx-auto">
            Tell us what you&apos;re building. We&apos;ll show you exactly how our AI agent team will accelerate it — no fluff, no hard sell.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3.5 rounded-xl font-semibold hover:opacity-90 transition-opacity"
            >
              Start the Conversation
            </Link>
            <Link
              href="/agents"
              className="inline-block bg-zinc-800 border border-zinc-700 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-zinc-700 transition-colors"
            >
              Meet the Agents
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
