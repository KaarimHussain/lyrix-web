import { Hero } from "./Hero";
import { ProductDemo } from "./ProductDemo";
import { BackedBy } from "./BackedBy";
import { RunItYourWay } from "./RunItYourWay";

export default function LandingPage() {
  return (
    <main className="bg-paper text-ink">
      <Hero />
      <ProductDemo />
      <BackedBy />
      <RunItYourWay />
    </main>
  );
}
