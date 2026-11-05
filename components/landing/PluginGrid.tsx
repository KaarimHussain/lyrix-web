"use client";

import { Box, Check, Puzzle, Search } from "lucide-react";
import { useMemo, useState } from "react";

/** One plugin from the Plugin Hub's public API (GET /api/hub/plugins on lyrix-cloud). */
export type HubPlugin = {
  name: string;
  title: string;
  description: string;
  category: string;
  author: string;
  latestVersion: string;
  cloudApproved: boolean;
  permissions: string[];
};

// Same categories as the Hub (lyrix-cloud lib/plugins/hub.ts).
const CATEGORIES: Record<string, string> = {
  content: "Content",
  design: "Design",
  marketing: "Marketing",
  seo: "SEO",
  forms: "Forms",
  integrations: "Integrations",
  ai: "AI",
  developer: "Developer tools",
};

export function PluginGrid({ plugins, appUrl }: { plugins: HubPlugin[] | null; appUrl: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => [...new Set((plugins ?? []).map((p) => p.category))], [plugins]);
  const shown = useMemo(() => {
    const q = query.toLowerCase();
    return (plugins ?? []).filter(
      (p) => (category === "all" || p.category === category) && [p.title, p.name, p.description, p.author].some((s) => s.toLowerCase().includes(q)),
    );
  }, [plugins, query, category]);

  if (!plugins || plugins.length === 0) {
    return (
      <section className="px-4 pb-28 font-geist">
        <div className="reveal mx-auto max-w-[1160px] rounded-[26px] border border-dashed border-line px-6 py-20 text-center">
          <Puzzle className="mx-auto size-10 text-stone/50" />
          <h3 className="mt-4 text-xl font-semibold text-ink">{plugins ? "No plugins published yet" : "The Plugin Hub opens with Lyrix Cloud"}</h3>
          <p className="mx-auto mt-2 max-w-md text-stone">
            {plugins
              ? "The Plugin Hub is open for publishing. Plugins appear here as soon as they pass the safety checks."
              : "Plugins are published to the Lyrix Plugin Hub on Lyrix Cloud. They'll be listed here once it's live."}
          </p>
          {plugins ? (
            <a href={`${appUrl}/dashboard/plugins`} className="mt-6 inline-block font-medium text-leaf underline underline-offset-4">
              Publish a plugin
            </a>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 pb-28 font-geist">
      <div className="mx-auto max-w-[1160px]">
        <div className="reveal flex flex-col gap-5 border-b border-line pb-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <label className="relative w-full md:max-w-[420px]">
              <span className="sr-only">Search plugins</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-stone" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search plugins..."
                className="h-12 w-full rounded-full border border-line bg-cream pr-4 pl-11 text-[15px] text-ink outline-none transition-colors placeholder:text-stone focus:border-leaf"
              />
            </label>
            <p className="text-sm text-stone">
              Showing <span className="font-mono font-semibold text-leaf">{shown.length}</span> {shown.length === 1 ? "plugin" : "plugins"}
            </p>
          </div>
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Plugin categories">
              {["all", ...categories].map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={category === c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${category === c ? "bg-ink text-paper" : "bg-[#f1eee7] text-stone hover:text-ink"}`}
                >
                  {c === "all" ? "All" : CATEGORIES[c] ?? c}
                </button>
              ))}
            </div>
          )}
        </div>

        {shown.length === 0 ? (
          <div className="mt-10 rounded-[26px] border border-dashed border-line px-6 py-20 text-center">
            <Box className="mx-auto size-10 text-stone/50" />
            <h3 className="mt-4 text-xl font-semibold text-ink">No plugins found</h3>
            <p className="mx-auto mt-2 max-w-md text-stone">Nothing matches that search. Try other words or another category.</p>
            <button onClick={() => { setQuery(""); setCategory("all"); }} className="mt-6 font-medium text-leaf underline underline-offset-4">
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <article key={p.name} className="flex flex-col rounded-[22px] bg-[#f5f1ea] p-6">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-[12px] bg-cream text-ink">
                    <Puzzle className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.01em] text-ink">
                      <span className="truncate">{p.title}</span>
                      {p.cloudApproved && (
                        <span title="Approved for Lyrix Cloud" className="grid size-[18px] shrink-0 place-items-center rounded-full bg-mint">
                          <Check className="size-3 text-leaf" strokeWidth={3} />
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 flex items-center gap-2 font-mono text-xs text-stone">
                      {p.latestVersion}
                      <span className="rounded-full bg-cream px-2 py-0.5 font-geist text-[11px] font-medium">{CATEGORIES[p.category] ?? p.category}</span>
                    </p>
                  </div>
                </div>
                <p className="mt-5 flex-1 text-[15px] leading-[1.55] text-stone">{p.description}</p>
                {p.permissions.length > 0 && (
                  <p className="mt-4 flex flex-wrap gap-2">
                    {p.permissions.map((permission) => (
                      <span key={permission} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-stone">{permission}</span>
                    ))}
                  </p>
                )}
                <p className="mt-5 border-t border-line pt-4 text-xs text-stone">
                  By {p.author} · <span className="font-mono">{p.name}</span>
                </p>
                <p className="mt-3 rounded-lg border border-line bg-cream px-4 py-2.5 text-xs text-ink">
                  {p.cloudApproved ? "Install from your site's Plugins page on Lyrix Cloud." : "Self-hosted only for now. The Lyrix CLI will install it into your plugins folder."}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
