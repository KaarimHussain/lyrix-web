import type { Metadata } from "next";
import { PageHero, PageShell } from "@/components/landing/PageShell";
import { Pricing } from "@/components/landing/Pricing";
import { TeamsBand } from "@/components/landing/TeamsBand";
import { RunItYourWay } from "@/components/landing/RunItYourWay";
import { FAQ } from "@/components/landing/FAQ";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Lyrix is free and open source to self-host. Lyrix Cloud is $10 / month, billed yearly.",
};

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Pricing"
        title="Simple"
        accent="pricing."
        text="Free and open source to self-host. Lyrix Cloud when you want it managed for you."
      />
      <Pricing heading={false} />
      <TeamsBand />
      <RunItYourWay />
      <FAQ />
    </PageShell>
  );
}
