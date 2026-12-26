import type { Metadata } from "next";
import { PageHero, PageShell } from "@/components/landing/PageShell";
import { Pricing } from "@/components/landing/Pricing";
import { CloudFeatures } from "@/components/landing/CloudFeatures";
import { RunItYourWay } from "@/components/landing/RunItYourWay";
import { FAQ } from "@/components/landing/FAQ";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Lyrix Cloud is free to start. Cloud Pro is $19 a month, or $180 a year. The self-hosted version is free and open source.",
};

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Pricing"
        title="Simple"
        accent="pricing."
        text="Start free on Lyrix Cloud and upgrade when you need more AI. Or self-host the open-source version for nothing."
      />
      <Pricing heading={false} />
      <CloudFeatures />
      <RunItYourWay />
      <FAQ />
    </PageShell>
  );
}
