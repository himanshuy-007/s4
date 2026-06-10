import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Intro from "@/components/site/Intro";
import Stats from "@/components/site/Stats";
import Marquee from "@/components/site/Marquee";
import Services from "@/components/site/Services";
import WaveConditions from "@/components/site/WaveConditions";
import Team from "@/components/site/Team";
import Testimonials from "@/components/site/Testimonials";
import FAQ from "@/components/site/FAQ";
import Footer from "@/components/site/Footer";

export default function Landing() {
  return (
    <main
      data-testid="landing-page"
      className="relative overflow-x-hidden bg-[#020D19] text-[#F2F5F8]"
    >
      <Navbar />
      <Hero />
      <Intro />
      <Stats />
      <Marquee />
      <Services />
      <WaveConditions />
      <Team />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}

