const LEFT_NAMES = ["Annette Black", "Prithvi Ellish", "Wade Warren", "Devon Lane", "Floyd Miles"];
const RIGHT_NAMES = ["Leslie Alexander", "Dhimas Mohamed", "Beginner Lessons", "Esther Howard", "Albert Flores"];

const PORTRAITS = [
  "https://images.unsplash.com/photo-1554384645-13eab165c24b?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?crop=entropy&cs=srgb&fm=jpg&q=85&w=600",
];

export default function Team() {
  return (
    <section
      id="team"
      data-testid="team-section"
      className="relative py-24 sm:py-32 px-6 md:px-12 border-t border-[#1A324A] bg-[#051424]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <ul className="space-y-2 text-left">
            {LEFT_NAMES.map((n) => (
              <li
                key={n}
                data-testid={`team-name-${n.toLowerCase().replace(/\s+/g, "-")}`}
                className="font-oswald uppercase tracking-[0.2em] text-sm text-[#8DADC8] hover:text-[#FF5C00] transition-colors cursor-default"
              >
                {n}
              </li>
            ))}
          </ul>
          <h2 className="font-marker text-4xl sm:text-5xl md:text-6xl text-white text-center leading-tight">
            Meet Our <br />
            <span className="text-[#FF5C00]">Teams</span>
          </h2>
          <ul className="space-y-2 text-left lg:text-right">
            {RIGHT_NAMES.map((n) => (
              <li
                key={n}
                data-testid={`team-name-${n.toLowerCase().replace(/\s+/g, "-")}`}
                className="font-oswald uppercase tracking-[0.2em] text-sm text-[#8DADC8] hover:text-[#FF5C00] transition-colors cursor-default"
              >
                {n}
              </li>
            ))}
          </ul>
        </div>

        {/* Portraits row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {PORTRAITS.map((src, i) => (
            <div
              key={i}
              data-testid={`team-portrait-${i}`}
              className="group relative aspect-[3/4] overflow-hidden border border-[#1A324A]"
            >
              <img
                src={src}
                alt={`Instructor ${i + 1}`}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020D19] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

