import { Hero } from "./Hero";
import { PageShell } from "./PageShell";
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

export default function LandingPage() {
  return (
    <PageShell>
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
    </PageShell>
  );
}
