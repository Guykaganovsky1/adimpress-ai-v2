"use client";

export default function ContactForm() {
  return (
    <form className="card space-y-5" onSubmit={(e) => e.preventDefault()}>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2 text-zinc-300">
            Your Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Somchai Prasert"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2 text-zinc-300">
            Work Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="somchai@company.co.th"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium mb-2 text-zinc-300">
          Company / Brand
        </label>
        <input
          id="company"
          type="text"
          placeholder="What are you building?"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors"
        />
      </div>

      <div>
        <label htmlFor="budget" className="block text-sm font-medium mb-2 text-zinc-300">
          Monthly Budget
        </label>
        <select
          id="budget"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
        >
          <option value="">Select a range</option>
          <option value="500-1500">$500 – $1,500 / month</option>
          <option value="1500-5000">$1,500 – $5,000 / month</option>
          <option value="5000-10000">$5,000 – $10,000 / month</option>
          <option value="10000+">$10,000+ / month</option>
          <option value="project">One-time project</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2 text-zinc-300">
          What do you need?
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us what you're working on — your biggest marketing challenge, what you've tried, and what success looks like for you..."
          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3.5 rounded-xl font-semibold hover:opacity-90 transition-opacity"
      >
        Send Message
      </button>

      <p className="text-center text-zinc-600 text-xs">
        We respond within 2 business hours. No spam, no sales scripts.
      </p>
    </form>
  );
}
