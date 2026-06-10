import { useEffect, useState } from "react";
import { Waves, Wind, Thermometer, Sun, Sunrise } from "lucide-react";
import Reveal from "@/components/site/Reveal";

// Mocked but believable "live" conditions; mild drift gives life to the UI.
const SPOTS = [
  { name: "Canggu â€” Batu Bolong", base: { wave: 1.4, period: 11, wind: 8, water: 28, sky: "Cloudy", best: "06:30" } },
  { name: "Uluwatu â€” Padang Padang", base: { wave: 2.1, period: 13, wind: 12, water: 27, sky: "Sunny", best: "07:10" } },
  { name: "Keramas â€” East Bali", base: { wave: 1.7, period: 12, wind: 6, water: 29, sky: "Partly", best: "06:50" } },
];

function drift(v, amp) {
  return +(v + (Math.random() - 0.5) * amp).toFixed(1);
}

export default function WaveConditions() {
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2200);
    return () => clearInterval(id);
  }, []);

  const base = SPOTS[active].base;
  const data = {
    ...base,
    // tick is used to re-roll values; values intentionally drift each interval
    wave: tick === 0 ? base.wave : drift(base.wave, 0.3),
    period: tick === 0 ? base.period : drift(base.period, 1),
    wind: tick === 0 ? base.wind : drift(base.wind, 2),
    water: tick === 0 ? base.water : drift(base.water, 0.4),
  };

  const ITEMS = [
    { icon: Waves, label: "Wave Height", val: `${data.wave} m` },
    { icon: Wind, label: "Wind", val: `${data.wind} kt` },
    { icon: Thermometer, label: "Water", val: `${data.water}Â°C` },
    { icon: Sun, label: "Sky", val: data.sky },
    { icon: Sunrise, label: "Best Window", val: data.best },
  ];

  return (
    <section
      id="conditions"
      data-testid="conditions-section"
      className="relative py-24 sm:py-32 px-6 md:px-12 border-t border-[#1A324A]"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-6">
            <span className="relative flex w-2.5 h-2.5">
              <span className="absolute inset-0 rounded-full bg-[#FF5C00] animate-ping opacity-75" />
              <span className="relative rounded-full w-2.5 h-2.5 bg-[#FF5C00]" />
            </span>
            <span className="font-oswald uppercase tracking-[0.3em] text-xs text-[#FF5C00]">
              Live Spot Conditions Â· Bali
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-marker text-4xl sm:text-5xl md:text-6xl text-white leading-tight max-w-3xl">
            Today&apos;s <span className="text-[#FF5C00]">Surf Report</span>
          </h2>
        </Reveal>

        {/* Spot selector */}
        <div className="mt-10 flex flex-wrap gap-3">
          {SPOTS.map((s, i) => (
            <button
              key={s.name}
              data-testid={`spot-tab-${i}`}
              onClick={() => setActive(i)}
              className={`font-oswald uppercase tracking-widest text-xs px-5 py-3 border transition-colors ${
                active === i
                  ? "bg-[#FF5C00] border-[#FF5C00] text-white"
                  : "bg-transparent border-[#1A324A] text-[#8DADC8] hover:border-[#FF5C00] hover:text-white"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        {/* Readings grid */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-px bg-[#1A324A] border border-[#1A324A]">
          {ITEMS.map((it, i) => {
            const Icon = it.icon;
            return (
              <div
                key={it.label}
                data-testid={`condition-${i}`}
                className="bg-[#081B2E] p-6 md:p-8 group hover:bg-[#0a2540] transition-colors"
              >
                <Icon className="w-5 h-5 text-[#FF5C00] mb-4" />
                <div className="font-marker text-3xl md:text-4xl text-white leading-none transition-all">
                  {it.val}
                </div>
                <div className="mt-3 font-oswald uppercase tracking-[0.2em] text-[10px] text-[#8DADC8]">
                  {it.label}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 font-oswald uppercase tracking-widest text-xs text-[#8DADC8]">
          * Forecast updates locally every few seconds. Book a lesson tuned to today&apos;s swell.
        </p>
      </div>
    </section>
  );
}

