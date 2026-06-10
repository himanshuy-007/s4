import { ArrowUpRight, GraduationCap, Waves, Trophy, Package, Tent } from "lucide-react";

const SERVICES = [
  {
    id: "beginner",
    title: "Beginner Lessons",
    icon: GraduationCap,
    desc: "Our beginner lessons are designed to make your first ride safe, fun, and unforgettable with patient, certified instructors.",
    span: "lg:col-span-8 lg:row-span-2",
    image:
      "https://images.unsplash.com/photo-1543616260-4cd60315436d?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
  },
  {
    id: "intermediate",
    title: "Intermediate Training",
    icon: Waves,
    desc: "Already comfortable on the board but want more bite to it? Sessions focus on refining your technique, paddle power and confidence.",
    span: "lg:col-span-4",
  },
  {
    id: "advanced",
    title: "Advanced Coaching",
    icon: Trophy,
    desc: "For experienced surfers seeking the ultimate. Personalised, championship-level coaching program designed to push your limits.",
    span: "lg:col-span-4",
  },
  {
    id: "rental",
    title: "Surfboard & Gear Rental",
    icon: Package,
    desc: "Travelling light? We've got you covered. Our surf shop offers a wide range of surfboards, wetsuits, and accessories.",
    span: "lg:col-span-6",
  },
  {
    id: "camps",
    title: "Beach Camps & Retreats",
    icon: Tent,
    desc: "Looking for a deeper connection with the ocean? Join our surf camps where days are filled with waves, yoga and salt air.",
    span: "lg:col-span-6",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative py-24 sm:py-32 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <h2 className="lg:col-span-7 font-marker text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
            Your Surfing <br />
            Journey Starts <span className="text-[#FF5C00]">Here</span>
          </h2>
          <p className="lg:col-span-5 font-oswald uppercase tracking-widest text-sm text-[#8DADC8] leading-relaxed">
            Five carefully crafted paths into the ocean â€” from your very first pop-up to advanced competitive
            coaching. Pick yours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-fr">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                data-testid={`service-card-${s.id}`}
                className={`relative bg-[#081B2E] border border-[#1A324A] p-8 hover:-translate-y-2 transition-transform duration-300 group overflow-hidden ${s.span} flex flex-col justify-between min-h-[280px]`}
              >
                {s.image && (
                  <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-700">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081B2E] via-[#081B2E]/70 to-transparent" />
                  </div>
                )}
                <div className="relative z-10 flex items-start justify-between">
                  <h3 className="font-marker text-2xl sm:text-3xl text-white max-w-xs leading-tight">
                    {s.title}
                  </h3>
                  <Icon className="w-8 h-8 text-[#FF5C00] shrink-0 group-hover:rotate-12 transition-transform" />
                </div>
                <div className="relative z-10 mt-6 flex items-end justify-between gap-4">
                  <p className="font-oswald text-sm text-[#8DADC8] leading-relaxed max-w-md">
                    {s.desc}
                  </p>
                  <ArrowUpRight className="w-6 h-6 text-white shrink-0 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Start Surf badge â€” rotating circular text */}
        <div className="mt-16 flex justify-center">
          <a
            href="#footer"
            data-testid="start-surf-badge"
            className="relative inline-flex items-center justify-center w-44 h-44 group"
          >
            {/* Rotating ring of text */}
            <svg
              viewBox="0 0 200 200"
              className="absolute inset-0 w-full h-full animate-[spin_18s_linear_infinite] group-hover:animate-[spin_6s_linear_infinite]"
            >
              <defs>
                <path
                  id="surf-circle"
                  d="M 100, 100 m -78, 0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
                />
              </defs>
              <text className="fill-white font-marker" style={{ fontSize: "18px", letterSpacing: "6px" }}>
                <textPath href="#surf-circle" startOffset="0">
                  Â· BOOK A WAVE Â· RIDE WITH US Â· BALI 2008 Â·
                </textPath>
              </text>
            </svg>
            <span className="relative w-24 h-24 rounded-full border-2 border-[#FF5C00] bg-[#020D19] flex items-center justify-center group-hover:bg-[#FF5C00] transition-colors">
              <span className="font-marker text-lg text-white">
                Start
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

