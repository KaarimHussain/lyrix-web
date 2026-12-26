import { Hero } from "./Hero";
import { PageShell } from "./PageShell";
import { ProductDemo } from "./ProductDemo";
import { BackedBy } from "./BackedBy";
import { RunItYourWay } from "./RunItYourWay";
import { Features } from "./Features";
import { LyrixAI } from "./LyrixAI";
import { CloudFeatures } from "./CloudFeatures";
import { Platform } from "./Platform";
import { Details } from "./Details";
import { Pricing } from "./Pricing";
import { FAQ } from "./FAQ";
import { Blog } from "./Blog";

// Showcase and Testimonials are hidden until there are real customer sites and quotes.
export default function LandingPage() {
  return (
    <PageShell>
      <Hero />
      <ProductDemo />
      <BackedBy />
      <RunItYourWay />
      <Features />
      <LyrixAI />
      <CloudFeatures />
      <Platform />
      <Details />
      <Pricing />
      <FAQ />
      <Blog />
    </PageShell>
  );
}
