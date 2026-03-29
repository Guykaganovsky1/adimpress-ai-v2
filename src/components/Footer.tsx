import Link from "next/link";

const footerLinks = [
  { href: "/",             label: "Home" },
  { href: "/services",     label: "Services" },
  { href: "/agents",       label: "Agents" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about",        label: "About" },
  { href: "/faq",          label: "FAQ" },
  { href: "/contact",      label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xl font-bold gradient-text">Adimpress AI</span>
            <p className="text-zinc-500 text-sm mt-1">
              Agentic AI marketing agency. 21 specialized agents, 24/7.
            </p>
            <p className="text-zinc-600 text-xs mt-2">Koh Phangan, Thailand · hello@adimpress.ai</p>
          </div>

          <nav className="flex flex-wrap gap-5 justify-center">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="text-zinc-600 text-xs">
            &copy; {new Date().getFullYear()} Adimpress AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
