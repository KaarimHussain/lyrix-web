import type { Metadata } from "next";
import { PageHero, PageShell } from "@/components/landing/PageShell";
import { PluginGrid, type HubPlugin } from "@/components/landing/PluginGrid";

export const metadata: Metadata = {
  title: "Plugins",
  description: "Plugins from the Lyrix Plugin Hub, checked for unsafe code and reviewed before they reach Lyrix Cloud.",
};

const appUrl = process.env.LYRIX_APP_URL ?? "http://localhost:3001";

/** The Plugin Hub's public catalogue (lyrix-cloud). Null when it can't be reached. */
async function loadPlugins(): Promise<HubPlugin[] | null> {
  try {
    const response = await fetch(`${appUrl}/api/hub/plugins`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) });
    if (!response.ok) return null;
    const payload = (await response.json()) as { plugins?: HubPlugin[] };
    return Array.isArray(payload.plugins) ? payload.plugins : null;
  } catch {
    return null;
  }
}

export default async function PluginMarketplacePage() {
  const plugins = await loadPlugins();
  return (
    <PageShell>
      <PageHero
        eyebrow="Lyrix Plugin Hub"
        title="Plugin"
        accent="marketplace."
        text="Plugins published to the Lyrix Plugin Hub. Every upload is checked for unsafe code and reviewed by AI, and the Lyrix team approves each version before it can run on Lyrix Cloud."
      />
      <PluginGrid plugins={plugins} appUrl={appUrl} />
    </PageShell>
  );
}
