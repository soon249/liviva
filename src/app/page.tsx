import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { Services } from "@/components/sections/services";
import { Methodology } from "@/components/sections/methodology";
import { Testimonials } from "@/components/sections/testimonials";
import { Banks } from "@/components/sections/banks";
import { News } from "@/components/sections/news";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Methodology />
      <Testimonials />
      <Banks />
      <News />
      <FinalCta />
    </>
  );
}
