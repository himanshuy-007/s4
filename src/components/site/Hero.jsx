import { ArrowDownRight } from "lucide-react";
import { FaInstagram as Instagram, FaFacebook as Facebook, FaYoutube as Youtube } from "react-icons/fa";
import { motion, useScroll, useTransform } from "framer-motion";
import heroBg from "../../assets/new_home_image.png";

export default function Hero() {
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 600], [0, 120]);
  const textY = useTransform(scrollY, [0, 600], [0, -60]);
  const fade = useTransform(scrollY, [0, 500], [1, 0.3]);

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-screen flex items-end pt-32 pb-12 px-6 md:px-12 overflow-hidden grain"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y: imgY }}>
        <img
          src={heroBg}
          alt="Surfer riding wave in Bali"
          className="w-full h-[120%] object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020D19]/30 via-[#020D19]/40 to-[#020D19]" />
      </motion.div>

      <motion.div className="relative z-10 max-w-7xl mx-auto w-full" style={{ y: textY, opacity: fade }}>
        {/* Tag */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-12 h-px bg-[#FF5C00]" />
          <span className="font-oswald uppercase tracking-[0.3em] text-xs text-[#FF5C00]">
            Bali Â· Indonesia Â· Est. 2008
          </span>
        </div>

        {/* Headline */}
        <h1
          data-testid="hero-headline"
          className="font-marker text-white leading-[0.95] tracking-tight text-6xl sm:text-7xl md:text-8xl lg:text-[10rem]"
        >
          Ride the Waves,
          <br />
          <span className="text-stroke-orange">Feel</span> the Freedom
        </h1>

        {/* Bottom bar */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          <div className="md:col-span-2">
            <p className="font-oswald uppercase tracking-widest text-sm text-[#8DADC8] max-w-md leading-relaxed">
              Welcome to The Heart of Bali Surf Co.
              <br />
              Built by Surfers, For Surfers, Every Day.
            </p>
          </div>
          <div className="flex items-center justify-start md:justify-end gap-5">
            <a href="#" data-testid="social-instagram" aria-label="Instagram" className="text-[#8DADC8] hover:text-[#FF5C00] transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" data-testid="social-facebook" aria-label="Facebook" className="text-[#8DADC8] hover:text-[#FF5C00] transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" data-testid="social-youtube" aria-label="YouTube" className="text-[#8DADC8] hover:text-[#FF5C00] transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="#services"
              data-testid="hero-cta-scroll"
              className="ml-2 inline-flex items-center gap-2 font-oswald uppercase tracking-[0.2em] text-xs px-5 py-3 bg-[#FF5C00] hover:bg-white hover:text-[#020D19] text-white transition-colors"
            >
              Explore <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

