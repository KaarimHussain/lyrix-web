"use client";

import { Check, Copy, ShieldCheck, Download, Box, LayoutPanelLeft, Database, Globe, Search } from "lucide-react";
import { useMemo, useState } from "react";

const plugins = [
    {
        name: "Supabase Auth",
        package: "@lyrix/auth-supabase",
        description: "Drop-in authentication blocks using Supabase GoTrue. Handles login, registration, and session management state natively.",
        icon: ShieldCheck,
        downloads: "124k",
        verified: true,
        category: "Auth",
        version: "v2.1.0",
        tags: ["identity", "oauth"]
    },
    {
        name: "Stripe Checkout",
        package: "@lyrix/pay-stripe",
        description: "PCI-compliant payment blocks. Compose pricing tables, one-click checkout flows, and customer portal links visually.",
        icon: Box,
        downloads: "89k",
        verified: true,
        category: "Monetization",
        version: "v1.4.2",
        tags: ["payments", "billing"]
    },
    {
        name: "Sanity CMS",
        package: "@lyrix/cms-sanity",
        description: "Map Sanity GROQ queries directly to Lyrix block props. Live preview support built-in for the studio.",
        icon: Database,
        downloads: "210k",
        verified: true,
        category: "Data",
        version: "v3.0.1",
        tags: ["content", "headless"]
    },
    {
        name: "Vercel Analytics",
        package: "@lyrix/analytics-vercel",
        description: "Zero-config analytics wrapper block. Automatically tracks page views and custom events emitted by other blocks.",
        icon: Globe,
        downloads: "340k",
        verified: true,
        category: "Analytics",
        version: "v1.0.5",
        tags: ["tracking", "metrics"]
    },
    {
        name: "Tailwind UI Core",
        package: "@lyrix/ui-tailwind",
        description: "A gigantic collection of un-styled, primitive blocks mapping directly to Tailwind UI's HTML structure.",
        icon: LayoutPanelLeft,
        downloads: "612k",
        verified: false,
        category: "UI",
        version: "v4.0.0",
        tags: ["components", "styling"]
    },
    {
        name: "Resend Email",
        package: "@lyrix/email-resend",
        description: "Contact form and newsletter capture blocks that hook directly into Resend's API without intermediate routes.",
        icon: ShieldCheck,
        downloads: "45k",
        verified: false,
        category: "Communication",
        version: "v1.1.0",
        tags: ["email", "forms"]
    },
];

const CATEGORIES = ["All", "Auth", "Data", "UI", "Analytics", "Monetization", "Communication"];

export function PluginGrid() {
  const [copied, setCopied] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const copy = (pkg: string) => {
    navigator.clipboard.writeText(`npm install ${pkg}`);
    setCopied(pkg);
    setTimeout(() => setCopied(null), 2000);
  };

  const shown = useMemo(() => {
    const q = query.toLowerCase();
    return plugins.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        [p.name, p.description, p.package, ...p.tags].some((s) => s.toLowerCase().includes(q)),
    );
  }, [query, category]);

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
                placeholder="Search plugins, packages, or tags..."
                className="h-12 w-full rounded-full border border-line bg-cream pr-4 pl-11 text-[15px] text-ink outline-none transition-colors placeholder:text-stone focus:border-leaf"
              />
            </label>
            <p className="text-sm text-stone">
              Showing <span className="font-mono font-semibold text-leaf">{shown.length}</span> plugins
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Plugin categories">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${category === c ? "bg-ink text-paper" : "bg-[#f1eee7] text-stone hover:text-ink"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {shown.length === 0 ? (
          <div className="mt-10 rounded-[26px] border border-dashed border-line px-6 py-20 text-center">
            <Box className="mx-auto size-10 text-stone/50" />
            <h3 className="mt-4 text-xl font-semibold text-ink">No plugins found</h3>
            <p className="mx-auto mt-2 max-w-md text-stone">
              We couldn&apos;t find any plugins matching your search criteria. Try adjusting your filters or search query.
            </p>
            <button onClick={() => { setQuery(""); setCategory("All"); }} className="mt-6 font-medium text-leaf underline underline-offset-4">
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <article key={p.package} className="flex flex-col rounded-[22px] bg-[#f5f1ea] p-6">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-[12px] bg-cream text-ink">
                    <p.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.01em] text-ink">
                      {p.name}
                      {p.verified && (
                        <span title="Official integration" className="grid size-[18px] place-items-center rounded-full bg-mint">
                          <Check className="size-3 text-leaf" strokeWidth={3} />
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 flex items-center gap-2 font-mono text-xs text-stone">
                      {p.version}
                      <span className="rounded-full bg-cream px-2 py-0.5 font-geist text-[11px] font-medium">{p.category}</span>
                    </p>
                  </div>
                </div>
                <p className="mt-5 flex-1 text-[15px] leading-[1.55] text-stone">{p.description}</p>
                <p className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-2.5 py-1 text-xs text-stone">#{t}</span>
                  ))}
                </p>
                <p className="mt-5 flex items-center gap-1.5 border-t border-line pt-4 text-xs text-stone">
                  <Download className="size-3.5" /> {p.downloads} installs
                </p>
                <button
                  onClick={() => copy(p.package)}
                  aria-label={`Copy npm install command for ${p.name}`}
                  className="mt-3 flex items-center justify-between gap-3 rounded-lg border-[1.5px] border-ink bg-cream px-4 py-2.5 text-left font-mono text-xs text-ink shadow-[3px_3px_0_#181611] transition-[transform,box-shadow] duration-150 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                >
                  <span className="truncate">npm i <span className="font-semibold text-leaf">{p.package}</span></span>
                  {copied === p.package ? <Check className="size-4 shrink-0 text-leaf" /> : <Copy className="size-4 shrink-0" />}
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
