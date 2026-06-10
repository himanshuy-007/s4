import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Do I need any experience to join?",
    a: "Not at all. Our beginner lessons are built for absolute first-timers â€” we'll teach you ocean safety, paddling, pop-ups and your first wave on day one.",
  },
  {
    q: "What should I bring to the surf lessons?",
    a: "Just swimwear, sunscreen (reef-safe please), a towel and a good attitude. We provide the surfboard, rash guard and all coaching gear. Optional but nice: a refillable water bottle and snacks for after.",
  },
  {
    q: "How long is each lesson?",
    a: "Standard lessons run 90 minutes in the water plus 20 minutes of warm-up and theory on the sand. Private and advanced sessions can be extended on request.",
  },
  {
    q: "Can I rent boards without taking lessons?",
    a: "Absolutely. Our surf shop rents shortboards, longboards, fish, soft-tops, leashes and wetsuits by the hour, day or week. Walk-ins welcome.",
  },
  {
    q: "Do you offer group or private sessions?",
    a: "Both. Groups are capped at 4 students per instructor for safety. Private 1-on-1 coaching is available daily and is the fastest way to level up.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="relative py-24 sm:py-32 px-6 md:px-12 border-t border-[#1A324A]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="font-marker text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
            Frequently Asked <br />
            <span className="text-[#FF5C00]">Questions</span>
          </h2>
          <p className="mt-6 font-oswald text-sm uppercase tracking-widest text-[#8DADC8] leading-relaxed max-w-md">
            Personalised coaching sessions, curated playlists for the beach days, and unforgettable moments
            captured by our team.
          </p>
        </div>

        <div className="lg:col-span-7">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-[#1A324A] data-[state=open]:bg-[#081B2E] transition-colors"
              >
                <AccordionTrigger
                  data-testid={`faq-trigger-${i + 1}`}
                  className="font-oswald uppercase tracking-wider text-base sm:text-lg text-white hover:text-[#FF5C00] hover:no-underline py-6 px-4 text-left"
                >
                  <span className="flex items-center gap-6">
                    <span className="text-[#FF5C00] font-marker text-xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item.q}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent
                  data-testid={`faq-content-${i + 1}`}
                  className="font-oswald text-[#8DADC8] leading-relaxed pb-6 px-4 pl-16 text-sm sm:text-base"
                >
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

