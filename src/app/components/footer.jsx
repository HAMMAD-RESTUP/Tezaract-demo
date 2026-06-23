import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

const servicesLinks = [
  {
    name: "Generative AI",
    href: "#services",
  },
  {
    name: "AI Agents",
    href: "#services",
  },
  {
    name: "AI Automation",
    href: "#services",
  },
  {
    name: "Custom Development",
    href: "#services",
  },
];

const companyLinks = [
  {
    name: "About Us",
    href: "#about",
  },
  {
    name: "Our Work",
    href: "#work",
  },
  {
    name: "Industries",
    href: "#industries",
  },
  {
    name: "Careers",
    href: "#contact",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#111111] px-6 pb-8 pt-24 text-white lg:px-12 lg:pt-32"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-[400px] w-[400px] rounded-full bg-[#ff5b35]/20 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#b8ff5a]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Contact Section */}
        <div
          id="contact"
          className="grid gap-10 border-b border-white/15 pb-20 lg:grid-cols-[1fr_auto] lg:items-end"
        >
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              <span className="h-2 w-2 rounded-full bg-[#b8ff5a]" />
              Start a conversation
            </p>

            <h2 className="max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-8xl">
              Have a bold idea?

              <span className="block text-white/35">
                Let&apos;s build it together.
              </span>
            </h2>
          </div>

          <a
            href="mailto:hello@tezeract.ai"
            aria-label="Send us an email"
            className="group flex h-28 w-28 items-center justify-center rounded-full bg-[#ff5b35] transition duration-300 hover:scale-105 hover:bg-[#b8ff5a] hover:text-black sm:h-36 sm:w-36"
          >
            <ArrowUpRight
              size={36}
              className="transition-transform duration-300 group-hover:-translate-y-2 group-hover:translate-x-2"
            />
          </a>
        </div>

        {/* Main Footer */}
        <div className="grid gap-14 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1fr]">
          {/* Brand */}
          <div>
            <a href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black">
                <Sparkles size={21} />
              </span>

              <span className="text-2xl font-semibold tracking-[-0.04em]">
                tezeract
                <span className="text-[#ff5b35]">.</span>
              </span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">
              We design and develop intelligent AI products that help ambitious
              businesses automate operations, innovate faster and achieve
              sustainable growth.
            </p>

            <a
              href="mailto:hello@tezeract.ai"
              className="mt-7 inline-flex items-center gap-3 text-sm font-medium text-white transition duration-300 hover:text-[#ff5b35]"
            >
              <Mail size={18} />
              hello@tezeract.ai
            </a>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/65 transition duration-300 hover:border-[#ff5b35] hover:bg-[#ff5b35] hover:text-white"
              >
                <FaLinkedinIn size={17} />
              </a>

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/65 transition duration-300 hover:border-[#ff5b35] hover:bg-[#ff5b35] hover:text-white"
              >
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-sm font-semibold text-white">
              Services
            </h3>

            <div className="flex flex-col gap-4">
              {servicesLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-white/45 transition duration-300 hover:translate-x-1 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-6 text-sm font-semibold text-white">
              Company
            </h3>

            <div className="flex flex-col gap-4">
              {companyLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-white/45 transition duration-300 hover:translate-x-1 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              Stay updated
            </h3>

            <p className="mt-4 text-sm leading-6 text-white/45">
              Receive the latest AI insights, creative ideas and project
              updates directly in your inbox.
            </p>

            <div className="mt-6 flex items-center gap-2 border-b border-white/20 pb-3">
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email address"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
              />

              <button
                type="button"
                aria-label="Subscribe to newsletter"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition duration-300 hover:bg-[#ff5b35] hover:text-white"
              >
                <ArrowUpRight size={17} />
              </button>
            </div>

            <p className="mt-3 text-[11px] leading-5 text-white/30">
              By subscribing, you agree to receive emails from us.
            </p>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-6 border-t border-white/15 pt-8 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} Tezeract AI. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#"
              className="transition duration-300 hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="transition duration-300 hover:text-white"
            >
              Terms of Service
            </a>

            <a
              href="#"
              className="transition duration-300 hover:text-white"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}