import { Waves, Compass, Sun } from "lucide-react";
import Reveal from "@/components/site/Reveal";

export default function Intro() {
  return (
    <section
      id="intro"
      data-testid="intro-section"
      className="relative py-24 sm:py-32 px-6 md:px-12 border-t border-[#1A324A]"
    >
      <div className="max-w-5xl mx-auto text-center">
        <Reveal>
        <h2
          data-testid="intro-headline"
          className="font-marker text-4xl sm:text-5xl md:text-6xl leading-tight text-white"
        >
          Surf is a Union of Ocean,
          <br />
          Adventure & <span className="text-[#FF5C00]">Community</span>
        </h2>
        </Reveal>

        <Reveal delay={0.1}>
        <div className="flex items-center justify-center gap-8 mt-10 text-[#8DADC8]">
          <Waves className="w-6 h-6" />
          <Compass className="w-6 h-6" />
          <Sun className="w-6 h-6" />
        </div>
        </Reveal>

        <Reveal delay={0.15}>
        <p className="mt-10 font-oswald text-base sm:text-lg text-[#8DADC8] leading-relaxed max-w-3xl mx-auto tracking-wide">
          Every wave is an experience in freedom, challenge, flow. Brought to life with a beginner-friendly
          surf team, high-quality boards & gear, personalised coaching sessions, curated playlists for the
          beach days, and unforgettable moments captured by our team. The ocean may or may not always be
          waiting. We are.
        </p>
        </Reveal>

        <Reveal delay={0.2}>
        <div className="mt-14 flex items-center justify-center gap-4 text-[#FF5C00]">
          <span className="font-marker text-3xl">[</span>
          <span className="font-oswald uppercase tracking-[0.3em] text-sm">
            Surf is a lifestyle, not just a sport
          </span>
          <span className="font-marker text-3xl">]</span>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

