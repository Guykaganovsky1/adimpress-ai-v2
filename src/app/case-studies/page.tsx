import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies | Adimpress AI — Real Results from AI Marketing",
  description: "See how Adimpress AI drives measurable growth. Real case studies with verified metrics from SaaS, fintech, and eCommerce brands.",
};

const caseStudies = [
  {
    slug: "techflow-saas",
    title: "TechFlow SaaS",
    industry: "B2B SaaS",
    tagline: "From Zero Organic to 50K Monthly Visitors in 4 Months",
    challenge: "Zero organic traffic. $50K/month paid spend with a 1.2x ROAS. High customer acquisition cost was killing growth.",
    solution: "We deployed 12 AI agents: Keyword Scout found 200+ keyword opportunities, Blog Architect built a 40-article content engine, SEO Agent fixed 150+ technical issues, Paid Ads Manager restructured campaign architecture.",
    results: "50,000+ monthly organic visitors in 4 months. Google Ads ROAS improved from 1.2x to 4.7x. CAC dropped 62%.",
    services: ["SEO Agent", "Content Writer", "Blog Architect", "Keyword Scout", "Paid Ads Manager", "Reporting Manager"],
    timeline: "90 days",
    metric1: { value: "50K+", label: "Monthly Visitors" },
    metric2: { value: "4.7x", label: "ROAS Improvement" },
    metric3: { value: "62%", label: "CAC Reduction" },
    gradient: "from-indigo-600 to-purple-600",
  },
  {
    slug: "datapulse-fintech",
    title: "DataPulse",
    industry: "Fintech",
    tagline: "10,000 New Email Subscribers in 60 Days",
    challenge: "Launching a new fintech product. Zero brand recognition. Needed to build credibility and capture leads fast.",
    solution: "AI agents built a full content + SEO strategy in 48 hours. Content Writer produced 24 educational articles. Social Media agents launched an omnichannel presence. Lead Gen Agent built automated nurture sequences.",
    results: "10,000 new email subscribers in 60 days. 340% increase in branded search queries. Product waitlist hit 5,000 signups organically.",
    services: ["SEO Agent", "Content Writer", "Blog Architect", "Social Media Manager", "Lead Gen Agent", "Email Strategist"],
    timeline: "60 days",
    metric1: { value: "10K", label: "New Subscribers" },
    metric2: { value: "340%", label: "Branded Search Lift" },
    metric3: { value: "5K", label: "Waitlist Signups" },
    gradient: "from-cyan-600 to-blue-600",
  },
  {
    slug: "novabrand-ecommerce",
    title: "NovaBrand",
    industry: "eCommerce / DTC",
    tagline: "35% of Traffic Now Organic — Reducing Paid Dependency",
    challenge: "100% dependent on paid ads. One algorithm change and the business was at risk. Needed to diversify into organic channels.",
    solution: "Built an organic growth engine: SEO content targeting buyer-intent keywords, product comparison content, blog addressing every customer question. Social Scheduler maintained consistent presence across Instagram and TikTok.",
    results: "Within 120 days, 35% of total traffic came from organic search. Paid dependency reduced from 100% to 65%. ROAS improved as organic compensated for paid efficiency drops.",
    services: ["SEO Agent", "Content Strategist", "Blog Architect", "Social Scheduler", "Community Manager", "Analytics Dashboard"],
    timeline: "120 days",
    metric1: { value: "35%", label: "Organic Traffic Share" },
    metric2: { value: "65%", label: "Less Paid Dependence" },
    metric3: { value: "4x", label: "Content Speed" },
    gradient: "from-emerald-600 to-teal-600",
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">Results That Speak</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-3 mb-4">
            Case <span className="gradient-text">Studies</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Real campaigns. Real metrics. AI agents delivering compounding growth for SaaS, fintech, and eCommerce brands.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {caseStudies.map((cs) => (
            <article key={cs.slug} className="card border-zinc-800 hover:border-indigo-500/30 transition-all duration-300 overflow-hidden">
              <div className={`bg-gradient-to-r ${cs.gradient} p-6 sm:p-8 -mx-6 -mt-6 mb-6`}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-white/70 text-xs font-medium uppercase tracking-wider">{cs.industry}</span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">{cs.title}</h2>
                    <p className="text-white/80 mt-1 text-sm">{cs.tagline}</p>
                  </div>
                  <span className="text-white/60 text-sm font-medium bg-white/10 px-3 py-1.5 rounded-full">{cs.timeline}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {[cs.metric1, cs.metric2, cs.metric3].map((m) => (
                  <div key={m.label} className="text-center bg-zinc-900/50 rounded-xl p-4">
                    <div className="text-2xl sm:text-3xl font-extrabold gradient-text">{m.value}</div>
                    <div className="text-zinc-500 text-xs mt-1">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2">The Challenge</h3>
                  <p className="text-zinc-300 text-sm leading-relaxed">{cs.challenge}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2">What We Did</h3>
                  <p className="text-zinc-300 text-sm leading-relaxed">{cs.solution}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2">The Result</h3>
                  <p className="text-zinc-300 text-sm leading-relaxed">{cs.results}</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-800">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">AI Agents Deployed</h3>
                <div className="flex flex-wrap gap-2">
                  {cs.services.map((s) => (
                    <span key={s} className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded-full border border-zinc-700">{s}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-3xl border border-indigo-500/20 p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Want results like these?</h2>
          <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
            Tell us about your business. We&apos;ll show you exactly how our AI agent team will tackle your specific growth challenge.
          </p>
          <Link href="/contact" className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3.5 rounded-xl font-semibold hover:opacity-90 transition-opacity">
            Start the Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
