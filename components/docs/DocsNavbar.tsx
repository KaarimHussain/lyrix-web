"use client";

import Link from "next/link";
import { Github, Search } from "lucide-react";
import { useState } from "react";
import Logo from "@/components/logo";
import { docs, docSlugs } from "@/lib/docs";

export function DocsNavbar() {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length
    ? docSlugs.filter((slug) => {
        const { title, description, sections } = docs[slug];
        const text = [title, description, ...sections.flatMap((s) => [s.heading, s.body])].join(" ").toLowerCase();
        return words.every((word) => text.includes(word));
      })
    : [];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-paper">
      <div className="container mx-auto flex h-14 items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" className="shrink-0"><Logo /></Link>

        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-stone" />
          <input
            type="search"
            aria-label="Search the docs"
            placeholder="Search docs"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setQuery("")}
            className="h-9 w-full rounded-lg border border-line bg-cream pl-8 pr-3 text-sm outline-none focus:border-leaf"
          />
          {words.length > 0 && (
            <div className="absolute inset-x-0 top-11 rounded-lg border border-line bg-cream p-1.5 text-sm shadow-[4px_4px_0_rgba(24,22,17,0.1)]">
              {results.map((slug) => (
                <Link key={slug} href={`/docs/${slug}`} onClick={() => setQuery("")} className="block rounded-md px-3 py-2 text-ink hover:bg-mint">
                  {docs[slug].title} <span className="ml-1 text-xs text-stone">{docs[slug].group}</span>
                </Link>
              ))}
              {results.length === 0 && <p className="px-3 py-2 text-stone">Nothing found.</p>}
            </div>
          )}
        </div>

        <a href="https://github.com/KaarimHussain/lyrix-starter" target="_blank" rel="noreferrer" aria-label="Lyrix on GitHub" className="grid size-9 shrink-0 place-items-center rounded-lg text-ink hover:bg-mint">
          <Github className="size-4" />
        </a>
      </div>
    </header>
  );
}
