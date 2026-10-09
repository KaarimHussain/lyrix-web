import { Hero } from "./Hero";
import { ProductDemo } from "./ProductDemo";
import { BackedBy } from "./BackedBy";
import { RunItYourWay } from "./RunItYourWay";
import { Features } from "./Features";
import { LyrixAI } from "./LyrixAI";
import { Platform } from "./Platform";

export default function LandingPage() {
  return (
    <main className="bg-paper text-ink">
      <Hero />
      <ProductDemo />
      <BackedBy />
      <RunItYourWay />
      <Features />
      <LyrixAI />
      <Platform />
    </main>
  );
}
