import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Adimpress AI | Get Started",
  description:
    "Get in touch with the Adimpress AI team. Tell us your goals and we'll assemble the right AI agent team for your business.",
  keywords: [
    "contact AI marketing agency",
    "Adimpress contact",
    "AI marketing consultation",
    "digital marketing agency contact",
  ],
  openGraph: {
    title: "Contact Adimpress AI | Get Started",
    description:
      "Get in touch with the Adimpress AI team. Tell us your goals and we'll set up the right AI agent team for you.",
    url: "https://adimpress.ai/contact",
    siteName: "Adimpress AI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Adimpress AI | Get Started",
    description:
      "Get in touch with the Adimpress AI team.",
  },
  alternates: {
    canonical: "https://adimpress.ai/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Let&apos;s <span className="gradient-text">Build Something</span>
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed">
            No hard sell. No pitch deck. Just a straight conversation about what you&apos;re building and how AI can accelerate it.
          </p>
        </div>

        {/* What to expect */}
        <div className="mb-8 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
          <h2 className="font-semibold mb-4 text-sm uppercase tracking-wider text-zinc-500">What happens next</h2>
          <div className="space-y-4">
            {[
              {
                step: "01",
                title: "We read your message",
                desc: "Within 2 hours during business hours. A real person — not a bot — will review your brief.",
              },
              {
                step: "02",
                title: "Quick discovery call",
                desc: "30 minutes. We ask questions, you tell us what&apos;s broken and what &quot;good&quot; looks like.",
              },
              {
                step: "03",
                title: "Custom proposal in 24 hours",
                desc: "A clear scope, timeline, and pricing — no fluff, no hidden fees.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xs font-bold shrink-0 mt-0.5">
                  {item.step}
                </div>
                <div>
                  <div className="font-medium text-sm mb-0.5">{item.title}</div>
                  <div className="text-zinc-400 text-sm" dangerouslySetInnerHTML={{ __html: item.desc }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <ContactForm />

        <div className="mt-10 grid sm:grid-cols-2 gap-4 text-center">
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-5">
            <div className="text-2xl mb-2">📬</div>
            <div className="text-sm text-zinc-400">Email</div>
            <div className="text-white font-medium text-sm mt-1">hello@adimpress.ai</div>
          </div>
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-5">
            <div className="text-2xl mb-2">🌍</div>
            <div className="text-sm text-zinc-400">Location</div>
            <div className="text-white font-medium text-sm mt-1">Koh Phangan, Thailand — Remote-First</div>
          </div>
        </div>

        <div className="mt-8 text-center text-zinc-500 text-sm">
          Working with teams across Thailand, Southeast Asia, and worldwide.
        </div>
      </div>
    </div>
  );
}
