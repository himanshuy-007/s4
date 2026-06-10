import { Waves } from "lucide-react";

const COLS = [
  { title: "Explore", items: ["Services", "Tours", "Teams"] },
  { title: "Company", items: ["Contact Us", "Careers", "Imprint"] },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      data-testid="site-footer"
      className="relative pt-32 pb-12 px-6 md:px-12 border-t border-[#1A324A] bg-[#010810] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-20">
        {COLS.map((c) => (
          <div key={c.title}>
            <h4 className="font-oswald uppercase tracking-[0.3em] text-xs text-[#FF5C00] mb-5">
              {c.title}
            </h4>
            <ul className="space-y-3">
              {c.items.map((it) => (
                <li key={it}>
                  <a
                    href="#"
                    data-testid={`footer-link-${it.toLowerCase().replace(/\s+/g, "-")}`}
                    className="font-oswald uppercase tracking-widest text-sm text-[#8DADC8] hover:text-white transition-colors"
                  >
                    {it}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="col-span-2">
          <h4 className="font-oswald uppercase tracking-[0.3em] text-xs text-[#FF5C00] mb-5">
            Catch us in Bali
          </h4>
          <p className="font-oswald text-sm text-[#8DADC8] leading-relaxed max-w-sm">
            Jl. Pantai Batu Bolong No. 88<br />
            Canggu, Bali â€” Indonesia 80361<br />
            <a href="mailto:aloha@nquora.surf" className="hover:text-[#FF5C00] transition-colors">
              aloha@nquora.surf
            </a>
            <br />
            +62 361 555 0182
          </p>
        </div>
      </div>

      {/* Huge wordmark */}
      <div className="relative">
        <div className="flex items-center justify-center gap-6">
          <Waves className="w-12 h-12 md:w-20 md:h-20 text-[#FF5C00]" />
          <h2
            data-testid="footer-wordmark"
            className="font-marker text-[20vw] md:text-[18vw] leading-none text-white tracking-tight select-none"
          >
            NQUORA
          </h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-[#1A324A] flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-oswald uppercase tracking-widest text-xs text-[#8DADC8]">
          Â© 2025 NQUORA Surf Co. â€” All rights reserved.
        </p>
        <p className="font-oswald uppercase tracking-widest text-xs text-[#8DADC8]">
          Made with salt water in Bali
        </p>
      </div>
    </footer>
  );
}

