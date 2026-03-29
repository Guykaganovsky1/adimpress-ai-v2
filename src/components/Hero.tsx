"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const floatVariant = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
  },
};

const stats = [
  { label: "Active AI Agents", value: "21" },
  { label: "Channels Managed", value: "8+" },
  { label: "Avg. First Response", value: "<2 hrs" },
  { label: "Uptime", value: "99.9%" },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const y = useTransform(scrollY, [0, 300], [0, 60]);

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[200px] bg-purple-600/8 rounded-full blur-[80px]" />
        <div className="absolute top-1/3 right-1/4 w-[250px] h-[180px] bg-indigo-400/6 rounded-full blur-[70px]" />
      </div>

      <motion.div
        style={{ opacity, y }}
        className="max-w-7xl mx-auto text-center relative"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div variants={item}>
            <span className="badge badge-indigo text-sm">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              Agentic AI Digital Marketing — Based in Koh Phangan, Thailand
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight text-balance"
          >
            Your Digital Marketing.
            <br />
            <span className="gradient-text-brand">Powered by AI Agents.</span>
            <br />
            <span className="text-zinc-600 text-4xl sm:text-5xl lg:text-6xl">Built to Scale.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={item}
            className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Adimpress is an agentic AI marketing agency deploying 21 specialized AI digital marketing agents 
            across SEO, content, paid ads, and web development — 24/7, at a fraction of agency costs. 
            No retainer traps. No slow turnaround.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-2"
          >
            <Link href="/services" className="btn-primary text-base px-8 py-3">
              See What We Do
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link href="/contact" className="btn-outline text-base px-8 py-3">
              Start a Conversation
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats panel */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-20 relative"
        >
          <motion.div
            variants={floatVariant}
            animate="animate"
            className="absolute -top-6 -left-4 w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 hidden lg:flex items-center justify-center"
          >
            <span className="text-lg">🤖</span>
          </motion.div>
          <motion.div
            variants={floatVariant}
            animate="animate"
            style={{ animationDelay: "1s" }}
            className="absolute -bottom-4 -right-4 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/20 hidden lg:flex items-center justify-center"
          >
            <span className="text-sm">⚡</span>
          </motion.div>

          <div className="bg-gradient-to-br from-zinc-900 to-zinc-900/80 rounded-3xl border border-zinc-800/80 p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-purple-500/5 pointer-events-none" />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 relative">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.08, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl font-extrabold gradient-text-brand tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-zinc-500 text-sm mt-1.5 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
