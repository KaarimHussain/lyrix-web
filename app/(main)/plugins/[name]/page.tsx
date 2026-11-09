import { ArrowLeft, Check, Puzzle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/landing/PageShell";
import { CATEGORIES } from "@/components/landing/PluginGrid";

type PluginDetails = {
  name: string;
  title: string;
  description: string;
  category: string;
  author: string;
  versions: { version: string; permissions: string[]; cloudApproved: boolean; createdAt: string }[];
};

const appUrl = process.env.LYRIX_APP_URL ?? "http://localhost:3001";

/** One plugin from the Plugin Hub (lyrix-cloud). Null when it doesn't exist; throws when the Hub can't be reached. */
async function loadPlugin(name: string): Promise<PluginDetails | null> {
  const response = await fetch(`${appUrl}/api/hub/plugins/${encodeURIComponent(name)}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Plugin Hub responded with ${response.status}`);
  return ((await response.json()) as { plugin: PluginDetails }).plugin;
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  const plugin = await loadPlugin((await params).name).catch(() => null);
  return plugin ? { title: plugin.title, description: plugin.description.slice(0, 160) } : { title: "Plugin" };
}

export default async function PluginDetailsPage({ params }: { params: Promise<{ name: string }> }) {
  const plugin = await loadPlugin((await params).name);
  if (!plugin) notFound();
  const latest = plugin.versions[0];

  return (
    <PageShell>
      <article className="rise mx-auto max-w-[760px] px-4 pt-[168px] pb-28 font-geist max-sm:pt-32">
        <Link href="/plugins" className="inline-flex items-center gap-2 text-sm font-medium text-stone transition-colors hover:text-ink">
          <ArrowLeft className="size-4" /> All plugins
        </Link>

        <header className="mt-8 flex items-center gap-5">
          <span className="grid size-16 shrink-0 place-items-center rounded-[16px] bg-[#f5f1ea] text-ink">
            <Puzzle className="size-7" />
          </span>
          <div className="min-w-0">
            <h1 className="text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink">{plugin.title}</h1>
            <p className="mt-2 text-sm text-stone">
              By {plugin.author} · {CATEGORIES[plugin.category] ?? plugin.category}
            </p>
          </div>
        </header>

        <p className="mt-8 text-lg leading-[1.55] text-ink">{plugin.description}</p>

        {latest?.cloudApproved ? (
          <p className="mt-8 flex items-center gap-2 text-sm font-medium text-leaf">
            <Check className="size-4" strokeWidth={3} /> Approved for Lyrix Cloud
          </p>
        ) : null}

        <section className="mt-10 border-t border-line pt-8">
          <h2 className="text-lg font-semibold text-ink">Install</h2>
          <p className="mt-2 text-[15px] leading-[1.55] text-stone">
            {latest?.cloudApproved ? "Install it from your site's Plugins page on Lyrix Cloud." : "Self-hosted only for now. The Lyrix CLI will install it into your plugins folder."}
          </p>
        </section>

        <section className="mt-10 border-t border-line pt-8">
          <h2 className="text-lg font-semibold text-ink">Permissions</h2>
          {latest?.permissions.length ? (
            <p className="mt-3 flex flex-wrap gap-2">
              {latest.permissions.map((permission) => (
                <span key={permission} className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-stone">{permission}</span>
              ))}
            </p>
          ) : (
            <p className="mt-2 text-[15px] text-stone">This plugin doesn&apos;t ask for any special permissions.</p>
          )}
        </section>

        <section className="mt-10 border-t border-line pt-8">
          <h2 className="text-lg font-semibold text-ink">Versions</h2>
          <ul className="mt-3 divide-y divide-line">
            {plugin.versions.map((version) => (
              <li key={version.version} className="flex items-center justify-between gap-4 py-3 text-sm">
                <span className="font-mono text-ink">{version.version}</span>
                <span className="text-stone">{new Date(version.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </PageShell>
  );
}
