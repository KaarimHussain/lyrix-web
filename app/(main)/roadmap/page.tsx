import { PageHero, PageShell } from "@/components/landing/PageShell";
import { Metadata } from "next";
import {
    Blocks,
    Braces,
    Cpu,
    FileJson,
    GitBranch,
    Globe,
    Layers,
    Paintbrush,
    Plug,
    Puzzle,
    Sparkles,
    Terminal,
    Users,
    Workflow,
    Zap,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Roadmap",
    description: "What's been shipped, what's in progress, and what's coming next for Lyrix.",
};

type Status = "done" | "in-progress" | "planned";

type RoadmapItem = {
    title: string;
    description: string;
    icon: React.ElementType;
    status: Status;
};

const items: RoadmapItem[] = [
    // Done
    {
        title: "Project Scaffolding",
        description: "CLI-based project setup via create-lyrix-app. Bootstraps a full Next.js + Lyrix project in seconds.",
        icon: Terminal,
        status: "done",
    },
    {
        title: "SEO & Metadata System",
        description: "Full OpenGraph, Twitter card, JSON-LD structured data, and sitemap support baked into lyrix-web.",
        icon: Globe,
        status: "done",
    },
    {
        title: "Visual Feature Pages",
        description: "Dedicated pages for Lyrix AI, Visual Editor, Renderer, Plugin Engine, Team Sync, and AI Automation.",
        icon: Paintbrush,
        status: "done",
    },
    {
        title: "Plugin Marketplace UI",
        description: "Searchable, filterable plugin registry with copy-to-install commands and category filtering.",
        icon: Puzzle,
        status: "done",
    },
    {
        title: "Pricing Page",
        description: "Community, Pro, and Enterprise tiers with transparent feature breakdowns and FAQ section.",
        icon: Layers,
        status: "done",
    },
    {
        title: "Docs Site",
        description: "Full docs with sidebar navigation, dynamic slug pages, prev/next navigation, and code blocks.",
        icon: Braces,
        status: "done",
    },

    // In Progress
    {
        title: "Block Registry & Runtime Renderer",
        description: "Core block resolution engine that maps JSON page data to React components at runtime.",
        icon: Cpu,
        status: "in-progress",
    },
    {
        title: "App Router Support",
        description: "Full compatibility with Next.js App Router including React Server Components and streaming.",
        icon: Zap,
        status: "in-progress",
    },
    {
        title: "JSON-Based Page Serialization",
        description: "Stable schema for serializing and deserializing page compositions to and from JSON.",
        icon: FileJson,
        status: "in-progress",
    },

    // Planned
    {
        title: "Visual Page Editor",
        description: "Drag-and-drop block composer with live preview. Build pages visually without leaving your codebase.",
        icon: Blocks,
        status: "planned",
    },
    {
        title: "Plugin System",
        description: "Function-based hook system for extending Lyrix with custom fields, lifecycle hooks, and block presets.",
        icon: Plug,
        status: "planned",
    },
    {
        title: "Lyrix AI Integration",
        description: "AI-assisted block generation, content translation, and inline editing powered by LLMs.",
        icon: Sparkles,
        status: "planned",
    },
    {
        title: "Team Sync & Collaboration",
        description: "Multiplayer editing with presence indicators, granular version history, and role-based permissions.",
        icon: Users,
        status: "planned",
    },
    {
        title: "AI Automation Pipelines",
        description: "Trigger GitHub Actions, cross-post to socials, and auto-generate SEO tags on publish.",
        icon: Workflow,
        status: "planned",
    },
    {
        title: "Playground & Examples",
        description: "Interactive demo environment and a library of real-world block examples to get started fast.",
        icon: GitBranch,
        status: "planned",
    },
];

const columns: { status: Status; label: string; dot: string; tile: string }[] = [
    { status: "done", label: "Shipped", dot: "bg-leaf", tile: "bg-mint text-leaf" },
    { status: "in-progress", label: "In progress", dot: "bg-[#ff7a1a] animate-pulse", tile: "bg-[#f5e2d6] text-[#c26a2e]" },
    { status: "planned", label: "Planned", dot: "bg-stone/40", tile: "bg-[#f1eee7] text-stone" },
];

export default function RoadmapPage() {
    return (
        <PageShell>
            <PageHero
                eyebrow="Public Roadmap"
                title="What's coming"
                accent="next."
                text="A transparent look at what's been shipped, what's actively being built, and what's on the horizon for Lyrix."
            />
            <section className="px-4 pb-28 font-geist">
                <div className="mx-auto grid max-w-[1160px] items-start gap-6 md:grid-cols-3">
                    {columns.map((col) => {
                        const colItems = items.filter((i) => i.status === col.status);
                        return (
                            <div key={col.status} className="reveal rounded-[26px] bg-[#f5f1ea] p-3">
                                <p className="flex items-center gap-2.5 px-3 pt-2 pb-4">
                                    <span className={`size-2 rounded-full ${col.dot}`} />
                                    <span className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-ink">{col.label}</span>
                                    <span className="ml-auto rounded-full bg-cream px-2.5 py-0.5 font-mono text-xs text-stone">{colItems.length}</span>
                                </p>
                                <ul className="space-y-2">
                                    {colItems.map((item) => (
                                        <li key={item.title} className="rounded-[18px] bg-cream p-5">
                                            <p className="flex items-start gap-3">
                                                <span className={`grid size-8 shrink-0 place-items-center rounded-[9px] ${col.tile}`}>
                                                    <item.icon className="size-4" />
                                                </span>
                                                <span className="pt-1 text-[15px] font-semibold leading-snug text-ink">{item.title}</span>
                                            </p>
                                            <p className="mt-3 text-sm leading-[1.55] text-stone">{item.description}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </section>
        </PageShell>
    );
}
