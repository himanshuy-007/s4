import { useEffect, useState } from "react";
import { Waves, Menu, X } from "lucide-react";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Tours", href: "#intro" },
  { label: "Conditions", href: "#conditions" },
  { label: "Teams", href: "#team" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#footer" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        data-testid="site-navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl bg-[#020D19]/80 border-b border-[#1A324A] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#top" data-testid="nav-brand" className="flex items-center gap-2 group">
            <Waves className="w-6 h-6 text-[#FF5C00] group-hover:rotate-12 transition-transform" />
            <span className="font-marker text-2xl tracking-tight text-white">NQUORA</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-9">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase()}`}
                className="font-oswald uppercase tracking-[0.2em] text-xs text-[#8DADC8] hover:text-[#FF5C00] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href="#services"
            data-testid="nav-cta-button"
            className="hidden md:inline-block font-oswald uppercase tracking-[0.2em] text-xs px-5 py-3 border border-white text-white hover:bg-[#FF5C00] hover:border-[#FF5C00] transition-colors"
          >
            Book a Wave
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            data-testid="mobile-menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#1A324A] text-white hover:border-[#FF5C00] hover:text-[#FF5C00] transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        data-testid="mobile-menu-drawer"
        className={`md:hidden fixed inset-0 z-40 transition-all duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#020D19]/95 backdrop-blur-xl"
          onClick={() => setOpen(false)}
        />
        <div className="relative h-full flex flex-col items-start justify-center px-8 gap-6">
          {LINKS.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              data-testid={`mobile-link-${l.label.toLowerCase()}`}
              className="font-marker text-4xl text-white hover:text-[#FF5C00] transition-colors"
              style={{
                transform: open ? "translateY(0)" : "translateY(20px)",
                opacity: open ? 1 : 0,
                transition: `all 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${0.1 + i * 0.06}s`,
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#services"
            onClick={() => setOpen(false)}
            data-testid="mobile-cta-button"
            className="mt-6 font-oswald uppercase tracking-[0.2em] text-xs px-6 py-4 bg-[#FF5C00] text-white"
          >
            Book a Wave
          </a>
        </div>
      </div>
    </>
  );
}

