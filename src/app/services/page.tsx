import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Marketing Services | Adimpress AI",
  description:
    "AI-powered digital marketing services: SEO, paid advertising, content creation, web development, and social media management.",
  keywords: [
    "digital marketing services",
    "SEO services",
    "content marketing",
    "paid advertising",
    "web development",
    "AI marketing",
  ],
  openGraph: {
    title: "Digital Marketing Services | Adimpress AI",
    description:
      "AI-powered marketing services: SEO, paid ads, content creation, websites, and more.",
    url: "https://adimpress.ai/services",
    siteName: "Adimpress AI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Services | Adimpress AI",
    description:
      "AI-powered marketing services: SEO, paid ads, content creation, websites, and more.",
  },
  alternates: {
    canonical: "https://adimpress.ai/services",
  },
};

const services = [
  {
    name: "SEO & Organic Marketing",
    description:
      "Most businesses chase paid traffic because they don&apos;t know what they&apos;re sitting on. We audit your site, find the keyword gaps your competitors are ignoring, and build a content engine that brings in qualified traffic — month after month — without paying for every click.",
    price: "From $1,500/mo",
    features: [
      "Full technical SEO audit with prioritized fix list",
      "Keyword research & competitor gap analysis",
      "Monthly SEO content production (blogs, landing pages)",
      "Link building & authority building",
      "Monthly rank tracking & performance reports",
    ],
    highlight: "Real traffic. compounding growth. zero ad spend.",
  },
  {
    name: "Paid Advertising",
    description:
      "We don&apos;t set campaigns and hope for the best. Our Bid Optimizer and Creative Director agents work together — adjusting bids in real time, killing underperforming ad sets, and scaling the ones that convert. You get the ROAS, not the vanity metrics.",
    price: "From $2,000/mo",
    features: [
      "Campaign architecture & audience segmentation",
      "Ad creative production (copy + visuals)",
      "Daily bid optimization & budget reallocation",
      "Conversion tracking setup (Meta, Google, LinkedIn)",
      "Weekly performance reports with clear ROAS data",
    ],
    highlight: "Every baht working. every single day.",
  },
  {
    name: "Content & Copywriting",
    description:
      "Your content says everything about your brand. We write copy that sounds like you — only sharper. Blog posts, email sequences, landing pages, social captions. At 10x human speed, without the filler fluff that makes readers bounce.",
    price: "From $800/mo",
    features: [
      "SEO-optimized blog posts (1,500–3,000 words)",
      "Email drip sequences (welcome, nurture, conversion)",
      "Landing page & ad creative copy",
      "Social media content calendars & captions",
      "Brand voice guidelines & tone documentation",
    ],
    highlight: "Words that sell. not just words that exist.",
  },
  {
    name: "Website Development",
    description:
      "Your website is your hardest-working salesperson. We build fast, conversion-focused sites — from high-converting landing pages to full SaaS platforms. Clean code, mobile-first design, and SEO baked in from day one.",
    price: "From $3,000/project",
    features: [
      "Custom design tailored to your brand",
      "Mobile-first, responsive development",
      "CMS integration (Sanity, Contentful, WordPress)",
      "Core Web Vitals optimization",
      "SEO-ready from launch: meta, schema, sitemap",
    ],
    highlight: "Sites that convert. not just sites that exist.",
  },
  {
    name: "Digital Strategy",
    description:
      "Before you spend a baht on ads or content, you need a map. We analyze your market, map your customer journey, and build a channel plan that&apos;s grounded in data — not assumptions. Includes competitor intel, funnel design, and a 90-day execution roadmap.",
    price: "From $2,500/project",
    features: [
      "Market research & competitor analysis",
      "Customer journey mapping",
      "Channel prioritization & budget allocation",
      "KPI framework & OKR setup",
      "90-day tactical roadmap with milestones",
    ],
    highlight: "No guesswork. a plan built on evidence.",
  },
  {
    name: "Social Media Management",
    description:
      "Consistency is what separates brands that grow from brands that get forgotten. We run your social presence end-to-end — content calendar, graphic design, caption writing, posting, and engagement. On-brand, on-schedule, every week.",
    price: "From $600/mo",
    features: [
      "Monthly content calendar (Instagram, LinkedIn, X)",
      "Custom graphic design for every post",
      "SEO-informed caption writing & hashtag research",
      "Scheduling & automated posting",
      "Monthly engagement report & growth analysis",
    ],
    highlight: "Your brand. always present. always on.",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Services Built for <span className="gradient-text">Speed</span>
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Every service we offer is powered by specialized AI agents working in concert. 
            No overhead. No slow turnaround. No retainer traps.
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-16">
          {services.map((s, i) => (
            <div key={s.name} className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:items-center`}>
              <div className="flex-1">
                <div className="text-indigo-400 text-xs font-semibold tracking-widest uppercase mb-2">{s.highlight}</div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">{s.name}</h2>
                <p className="text-zinc-400 leading-relaxed mb-6">{s.description}</p>
                <div className="text-indigo-400 font-semibold text-sm mb-6">{s.price}</div>
                <ul className="space-y-3">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-zinc-300">
                      <svg className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:w-80 h-48 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 flex items-center justify-center">
                <div className="text-6xl opacity-30">
                  {i === 0 ? '🔍' : i === 1 ? '📈' : i === 2 ? '✍️' : i === 3 ? '🌐' : i === 4 ? '🗺️' : '📱'}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center bg-gradient-to-br from-zinc-900 to-zinc-900/80 rounded-2xl border border-zinc-800 p-10 sm:p-14">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Not sure which service you need?</h2>
          <p className="text-zinc-400 mb-8 max-w-md mx-auto">
            That&apos;s okay. Book a free 30-minute call and we&apos;ll map out exactly what will move the needle for your business — no commitment required.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3.5 rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Book a Free Strategy Call
          </Link>
        </div>
      </div>
    </div>
  );
}
