import ReactFastMarquee from "react-fast-marquee";
const Marquee = ReactFastMarquee.default || ReactFastMarquee;

const WORDS = [
  "More Than Just Surfing",
  "Salt In The Air",
  "Bali Coastlines",
  "Sunrise Sessions",
  "Built By Surfers",
];

export default function MarqueeBlock() {
  return (
    <section
      data-testid="marquee-section"
      className="relative py-10 border-y border-[#1A324A] bg-[#051424] overflow-hidden"
    >
      <Marquee gradient={false} speed={45} pauseOnHover>
        {WORDS.map((w, i) => (
          <div key={i} className="flex items-center mx-8">
            <span className="font-marker text-5xl sm:text-6xl text-stroke tracking-wider whitespace-nowrap">
              {w}
            </span>
            <span className="mx-8 text-[#FF5C00] text-3xl">âœ¦</span>
          </div>
        ))}
      </Marquee>

      {/* Wave imagery row */}
      <div className="mt-10 grid grid-cols-3 gap-4 max-w-7xl mx-auto px-6 md:px-12">
        <img
          src="https://images.unsplash.com/photo-1502680390469-be75c86b636f?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200"
          alt="Surfer riding wave at sunset"
          className="w-full h-32 md:h-48 object-cover grayscale hover:grayscale-0 transition duration-700"
        />
        <img
          src="https://images.unsplash.com/photo-1484387436194-cf7cb70800ce?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200"
          alt="Ocean wave texture"
          className="w-full h-32 md:h-48 object-cover grayscale hover:grayscale-0 transition duration-700"
        />
        <img
          src="https://images.unsplash.com/photo-1531722569936-825d3dd91b15?crop=entropy&cs=srgb&fm=jpg&q=85&w=900"
          alt="Surfer wave 3"
          className="w-full h-32 md:h-48 object-cover grayscale hover:grayscale-0 transition duration-700"
        />
      </div>
    </section>
  );
}

