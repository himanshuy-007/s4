import { Quote, Star } from "lucide-react";
import Reveal from "@/components/site/Reveal";

const TESTIMONIALS = [
  {
    name: "Maya Sutanto",
    role: "First-time surfer Â· Jakarta",
    text: "Showed up terrified of the ocean. Three days later I was standing up on green waves and grinning like an idiot. The instructors read the water for you â€” pure magic.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  },
  {
    name: "Lukas Brenner",
    role: "Intermediate Â· Berlin",
    text: "Came for a week, stayed for three. The Keramas dawn patrols with Dhimas changed how I read swell. NQUORA crew feels like family now.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  },
  {
    name: "Priya Raghavan",
    role: "Beach Camp Alum Â· Mumbai",
    text: "The retreat is a perfect mix of waves, food, sunset yoga and the loudest laughter at dinner. Already booking next year.",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="relative py-24 sm:py-32 px-6 md:px-12 border-t border-[#1A324A] bg-[#051424]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="font-marker text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
              Stoke, <span className="text-[#FF5C00]">Straight</span>
              <br /> From the Water
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="font-oswald uppercase tracking-widest text-sm text-[#8DADC8] leading-relaxed">
              Real words from real surfers who paddled out with us this season. No filters, no fluff.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <article
                data-testid={`testimonial-${i}`}
                className="relative h-full bg-[#081B2E] border border-[#1A324A] p-8 group hover:border-[#FF5C00] transition-colors"
              >
                <Quote className="w-8 h-8 text-[#FF5C00] mb-6" />
                <p className="font-oswald text-[15px] text-white leading-relaxed min-h-[180px]">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-6 pt-6 border-t border-[#1A324A] flex items-center gap-4">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-12 h-12 object-cover grayscale group-hover:grayscale-0 transition"
                  />
                  <div className="flex-1">
                    <div className="font-oswald uppercase tracking-widest text-sm text-white">
                      {t.name}
                    </div>
                    <div className="font-oswald uppercase tracking-widest text-[11px] text-[#8DADC8]">
                      {t.role}
                    </div>
                  </div>
                </div>
                <div className="absolute top-8 right-8 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-[#FF5C00] text-[#FF5C00]" />
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

