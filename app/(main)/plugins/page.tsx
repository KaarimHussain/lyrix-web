import type { Metadata } from "next";
import { PageHero, PageShell } from "@/components/landing/PageShell";
import { PluginGrid } from "@/components/landing/PluginGrid";

export const metadata: Metadata = {
  title: "Plugins",
  description: "Official and community-built integrations for Lyrix.",
};

export default function PluginMarketplacePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Lyrix Ecosystem"
        title="Plugin"
        accent="marketplace."
        text="Official and community-built integrations for Lyrix. Extend your block editor with auth, analytics, data sources, and UI frameworks instantly via CLI."
      />
      <PluginGrid />
    </PageShell>
  );
}
