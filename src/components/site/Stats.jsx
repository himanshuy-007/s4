import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/site/Reveal";

const STATS = [
  { value: 17, suffix: "+", label: "Years Riding", caption: "Since 2008 in Bali" },
  { value: 12400, suffix: "+", label: "Students Coached", caption: "From first pop-up to barrel" },
  { value: 38, suffix: "", label: "Local Instructors", caption: "ISA & ASI certified" },
  { value: 9, suffix: "", label: "Surf Spots Mapped", caption: "Canggu to Uluwatu" },
];

function useCountUp(target, inView, duration = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.floor(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  return val;
}

function StatCard({ stat, index }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setInView(true),
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const count = useCountUp(stat.value, inView);
  return (
    <div
      ref={ref}
      data-testid={`stat-card-${index}`}
      className="relative border-l-2 border-[#1A324A] pl-6 py-4 hover:border-[#FF5C00] transition-colors group"
    >
      <div className="font-marker text-5xl sm:text-6xl text-white leading-none">
        {count.toLocaleString()}
        <span className="text-[#FF5C00]">{stat.suffix}</span>
      </div>
      <div className="mt-3 font-oswald uppercase tracking-[0.25em] text-sm text-white">
        {stat.label}
      </div>
      <div className="mt-1 font-oswald uppercase tracking-widest text-xs text-[#8DADC8]">
        {stat.caption}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section
      data-testid="stats-section"
      className="relative py-20 px-6 md:px-12 border-t border-[#1A324A] bg-[#020D19]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <StatCard stat={s} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

