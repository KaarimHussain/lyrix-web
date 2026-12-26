import { PageHero, PageShell } from "@/components/landing/PageShell";
import { Metadata } from "next";
import {
    Braces, Cloud, Globe, Paintbrush, Terminal, Zap,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Changelog",
    description: "Every update, improvement, and fix shipped to Lyrix.",
};

type ChangeType = "new" | "improved" | "fixed" | "infra";

type Change = {
    type: ChangeType;
    text: string;
};

type Release = {
    version: string;
    date: string;
    tag?: string;
    icon: React.ElementType;
    summary: string;
    changes: Change[];
};

const releases: Release[] = [
    {
        version: "Lyrix Cloud",
        date: "December 2026",
        tag: "Latest",
        icon: Cloud,
        summary: "Public hosting, a new address, a redesigned dashboard and SEO tools for every page.",
        changes: [
            { type: "new", text: "Public hosting: published sites open at their own address, like your-site.uselyrix.com" },
            { type: "new", text: "Lyrix Cloud now lives at app.uselyrix.com" },
            { type: "new", text: "SEO tools: page scores, a list of what to fix, Google and social previews, and Fill with AI" },
            { type: "new", text: "Search every site and page with Ctrl+K, plus keyboard shortcuts across the dashboard" },
            { type: "improved", text: "Redesigned dashboard, forms inbox and Lyrix AI page" },
            { type: "fixed", text: "Email addresses must be verified before signing in" },
        ],
    },
    {
        version: "Lyrix Cloud",
        date: "October 2026",
        icon: Cloud,
        summary: "Lyrix Cloud is live: a hosted dashboard and editor for your sites, with Lyrix AI and the Plugin Hub.",
        changes: [
            { type: "new", text: "Sites dashboard with Overview, Pages, Theme, Forms, AI and Settings for each site" },
            { type: "new", text: "Visual page and block editor with drafts, publishing, autosave and version history" },
            { type: "new", text: "Lyrix AI: an agent that builds and edits pages from your widgets, blocks and theme, plus Ask AI on any element" },
            { type: "new", text: "Plugin Hub: plugins are scanned, AI-reviewed and approved per version, then run in an isolated sandbox" },
            { type: "new", text: "Theme editor, Form widget with submissions, and image uploads with responsive WebP copies" },
            { type: "new", text: "Sign in with Google or email, and Cloud plans billed yearly or monthly" },
        ],
    },
    {
        version: "v0.1.0",
        date: "March 2025",
        icon: Zap,
        summary: "Initial public release of lyrix-web. Full marketing site, docs, and plugin marketplace shipped.",
        changes: [
            { type: "new", text: "Landing page with Hero, Problem, Solution, Code Showcase, Philosophy, Roadmap Teaser, and CTA sections" },
            { type: "new", text: "Full docs site with sidebar navigation, dynamic slug pages, and prev/next navigation" },
            { type: "new", text: "Plugin marketplace with search, category filtering, and copy-to-install commands" },
            { type: "new", text: "Pricing page and FAQ" },
            { type: "new", text: "Login and Register pages with GitHub OAuth UI, password strength indicator" },
            { type: "new", text: "404 page with terminal-style error display" },
            { type: "new", text: "Roadmap page with Kanban-style Shipped / In Progress / Planned columns" },
            { type: "new", text: "Sticky navbar with Features megamenu, Plugins, Docs, and Pricing links" },
            { type: "new", text: "Full SEO metadata, OpenGraph, Twitter card, and JSON-LD structured data" },
            { type: "new", text: "site.webmanifest for PWA support" },
            { type: "infra", text: "Route group (main) layout refactor to isolate Docs navbar from main navbar" },
            { type: "infra", text: "LyrixInput custom component with default, password, and search variants" },
        ],
    },
    {
        version: "v0.0.4",
        date: "February 2025",
        icon: Paintbrush,
        summary: "Feature detail pages and footer ecosystem grid shipped.",
        changes: [
            { type: "new", text: "Lyrix AI feature page with purple accent theme" },
            { type: "new", text: "Visual Editor feature page with blue accent theme" },
            { type: "new", text: "Native Renderer feature page with green accent theme" },
            { type: "new", text: "Plugin Engine feature page with amber accent theme" },
            { type: "new", text: "Team Sync feature page with slate accent theme" },
            { type: "new", text: "AI Automation feature page with orange accent theme" },
            { type: "new", text: "Footer with product ecosystem grid, animated LYRIX watermark wordmark" },
        ],
    },
    {
        version: "v0.0.3",
        date: "February 2025",
        icon: Braces,
        summary: "Design system, fonts, and global layout established.",
        changes: [
            { type: "new", text: "Inter Tight + Geist Mono font setup via next/font" },
            { type: "new", text: "Full Tailwind CSS v4 + shadcn/ui integration with oklch color tokens" },
            { type: "new", text: "Custom globals.css with bg-dot-grid, bg-noise, radial-glow, and glow-shadow utilities" },
            { type: "new", text: "Dark mode CSS variable system via .dark class" },
            { type: "new", text: "container-layout utility class for consistent page padding" },
            { type: "improved", text: "Button component customized with 3D press shadow effect and bounce animation" },
        ],
    },
    {
        version: "v0.0.2",
        date: "January 2025",
        icon: Globe,
        summary: "SEO infrastructure and metadata system set up.",
        changes: [
            { type: "new", text: "metadataBase, title template, OpenGraph, and Twitter card configured in root layout" },
            { type: "new", text: "JSON-LD WebSite and SoftwareApplication schema added" },
            { type: "new", text: "Robots config with googleBot directives" },
            { type: "new", text: "Favicon and icon config for App Router (/app directory)" },
        ],
    },
    {
        version: "v0.0.1",
        date: "January 2025",
        icon: Terminal,
        summary: "Repo initialized. lyrix-web project scaffolded.",
        changes: [
            { type: "new", text: "Next.js 16 App Router project bootstrapped" },
            { type: "new", text: "Separate repo structure decided: lyrix-cli and lyrix-web as independent repos" },
            { type: "infra", text: "ESLint, TypeScript, Tailwind CSS, and PostCSS configured" },
        ],
    },
];

const typeConfig: Record<ChangeType, { label: string; className: string }> = {
    new: { label: "New", className: "bg-mint text-leaf" },
    improved: { label: "Improved", className: "bg-[#dce6f7] text-[#3b5bc4]" },
    fixed: { label: "Fixed", className: "bg-[#f5dde6] text-[#c2517a]" },
    infra: { label: "Infra", className: "bg-[#f1eee7] text-stone" },
};

export default function ChangelogPage() {
    return (
        <PageShell>
            <PageHero
                eyebrow="Changelog"
                title="Every update,"
                accent="documented."
                text="A full history of everything shipped to Lyrix — newest first."
            />
            <section className="px-4 pb-28 font-geist">
                <ol className="relative mx-auto max-w-[900px]">
                    <span aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-line max-md:hidden" />
                    {releases.map((release, i) => (
                        <li key={release.version + release.date} className="reveal relative grid gap-6 pb-16 last:pb-0 md:grid-cols-[16px_180px_1fr] md:gap-8">
                            <span className={`mt-2 size-[15px] rounded-full border-2 max-md:hidden ${i === 0 ? "border-leaf bg-leaf shadow-[0_0_0_5px_#ddefe3]" : "border-line bg-paper"}`} />
                            <div>
                                <p className="flex items-center gap-2.5">
                                    <span className="grid size-8 place-items-center rounded-[9px] bg-mint text-leaf">
                                        <release.icon className="size-4" />
                                    </span>
                                    <span className="font-mono text-lg font-semibold tracking-tight text-ink">{release.version}</span>
                                </p>
                                <p className="mt-2 font-mono text-xs text-stone">{release.date}</p>
                                {release.tag && (
                                    <span className="mt-3 inline-block rounded-full bg-leaf px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                                        {release.tag}
                                    </span>
                                )}
                            </div>
                            <div>
                                <p className="text-lg leading-[1.45] text-ink">{release.summary}</p>
                                <ul className="mt-5 space-y-3 rounded-[22px] bg-[#f5f1ea] p-6">
                                    {release.changes.map((change, j) => (
                                        <li key={j} className="flex items-start gap-3">
                                            <span className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${typeConfig[change.type].className}`}>
                                                {typeConfig[change.type].label}
                                            </span>
                                            <span className="text-[15px] leading-[1.55] text-stone">{change.text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        </PageShell>
    );
}
