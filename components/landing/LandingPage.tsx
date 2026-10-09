import { Hero } from "./Hero";
import { ProductDemo } from "./ProductDemo";
import { BackedBy } from "./BackedBy";
import { RunItYourWay } from "./RunItYourWay";
import { Features } from "./Features";
import { LyrixAI } from "./LyrixAI";
import { Platform } from "./Platform";
import { Showcase } from "./Showcase";
import { Details } from "./Details";
import { Pricing } from "./Pricing";
import { Testimonials } from "./Testimonials";
import { FAQ } from "./FAQ";
import { Blog } from "./Blog";
import { ClosingCta } from "./ClosingCta";
import { Footer } from "./Footer";
import { Reveals } from "./Reveals";

export default function LandingPage() {
  return (
    <main className="bg-paper text-ink [zoom:0.85]">
      <Hero />
      <ProductDemo />
      <BackedBy />
      <RunItYourWay />
      <Features />
      <LyrixAI />
      <Platform />
      <Showcase />
      <Details />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Blog />
      <ClosingCta />
      <Footer />
      <Reveals />
    </main>
  );
}
