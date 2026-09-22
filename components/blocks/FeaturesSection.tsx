"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { MousePointer2, Sparkles, Zap, Blocks, Users2, Activity, ArrowRight } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.07, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] },
  }),
};

type Feature = {
  tag: string;
  icon: React.ElementType;
  href: string;
  title: string;
  description: string;
  c: {
    iconBg: string;
    iconText: string;
    tagText: string;
    tagBg: string;
    tagBorder: string;
    cardBg: string;
    cardBorder: string;
    linkText: string;
  };
};

const features: Feature[] = [
  {
    tag: "Visual Editor",
    icon: MousePointer2,
    href: "/features/visual-editor",
    title: "Edit pages without touching code.",
    description:
      "Compose pages visually in lx-admin. Developers own the components, editors own the content — one project, no stepping on each other.",
    c: {
      iconBg: "bg-blue-500/12",
      iconText: "text-blue-600",
      tagText: "text-blue-700",
      tagBg: "bg-blue-500/8",
      tagBorder: "border-blue-500/20",
      cardBg: "bg-blue-500/[0.025]",
      cardBorder: "border-blue-500/20",
      linkText: "text-blue-600 group-hover:text-blue-700",
    },
  },
  {
    tag: "Lyrix AI",
    icon: Sparkles,
    href: "/features/lyrix-ai",
    title: "AI that knows your block schema.",
    description:
      "Generate layouts and populate block fields using an AI aware of your registered components — not a generic chatbot guessing at your structure.",
    c: {
      iconBg: "bg-purple-500/12",
      iconText: "text-purple-600",
      tagText: "text-purple-700",
      tagBg: "bg-purple-500/8",
      tagBorder: "border-purple-500/20",
      cardBg: "bg-purple-500/[0.025]",
      cardBorder: "border-purple-500/20",
      linkText: "text-purple-600 group-hover:text-purple-700",
    },
  },
  {
    tag: "Renderer",
    icon: Zap,
    href: "/features/renderer",
    title: "Your render pipeline, nothing else.",
    description:
      "LyrixRenderer maps serialized block data to your React components. SSR, SSG, ISR — all supported natively with zero hidden magic.",
    c: {
      iconBg: "bg-emerald-500/12",
      iconText: "text-emerald-600",
      tagText: "text-emerald-700",
      tagBg: "bg-emerald-500/8",
      tagBorder: "border-emerald-500/20",
      cardBg: "bg-emerald-500/[0.025]",
      cardBorder: "border-emerald-500/20",
      linkText: "text-emerald-600 group-hover:text-emerald-700",
    },
  },
  {
    tag: "Plugin Engine",
    icon: Blocks,
    href: "/features/plugin-engine",
    title: "Extend anything with a TypeScript function.",
    description:
      "Custom field types, block transforms, third-party integrations. Plugins live in your codebase, typed and versioned with git.",
    c: {
      iconBg: "bg-amber-500/12",
      iconText: "text-amber-600",
      tagText: "text-amber-700",
      tagBg: "bg-amber-500/8",
      tagBorder: "border-amber-500/20",
      cardBg: "bg-amber-500/[0.025]",
      cardBorder: "border-amber-500/20",
      linkText: "text-amber-600 group-hover:text-amber-700",
    },
  },
  {
    tag: "Team Sync",
    icon: Users2,
    href: "/features/team-sync",
    title: "Editors and devs. Same project. No conflict.",
    description:
      "Content editors and developers work simultaneously. Changes sync live without blocking deployments or overwriting each other's work.",
    c: {
      iconBg: "bg-slate-500/12",
      iconText: "text-slate-600",
      tagText: "text-slate-700",
      tagBg: "bg-slate-500/8",
      tagBorder: "border-slate-500/20",
      cardBg: "bg-slate-500/[0.025]",
      cardBorder: "border-slate-500/20",
      linkText: "text-slate-600 group-hover:text-slate-700",
    },
  },
  {
    tag: "Studio",
    icon: Activity,
    href: "/features/studio",
    title: "Production tooling when you need it.",
    description:
      "Block usage analytics, schema versioning, environment management, and access controls — all inside the Lyrix Studio dashboard.",
    c: {
      iconBg: "bg-rose-500/12",
      iconText: "text-rose-600",
      tagText: "text-rose-700",
      tagBg: "bg-rose-500/8",
      tagBorder: "border-rose-500/20",
      cardBg: "bg-rose-500/[0.025]",
      cardBorder: "border-rose-500/20",
      linkText: "text-rose-600 group-hover:text-rose-700",
    },
  },
];

function FeatureCard({ f, i, wide = false }: { f: Feature; i: number; wide?: boolean }) {
  const Icon = f.icon;
  return (
    <motion.div
      custom={i}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="h-full"
    >
      <Link
        href={f.href}
        className={`group flex h-full rounded-2xl border ${f.c.cardBorder} ${f.c.cardBg} overflow-hidden transition-all duration-300 hover:shadow-md hover:border-opacity-40 ${wide ? "flex-row items-center gap-8 p-7 md:p-8" : "flex-col p-6"}`}
      >
        {/* Icon */}
        <div className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center ${f.c.iconBg} ${wide ? "" : "mb-4"}`}>
          <Icon className={`w-5 h-5 ${f.c.iconText}`} />
        </div>

        <div className={`flex flex-col ${wide ? "flex-1" : "flex-1"}`}>
          {/* Tag */}
          <span className={`self-start text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${f.c.tagBg} ${f.c.tagBorder} ${f.c.tagText} mb-3`}>
            {f.tag}
          </span>

          {/* Title + description */}
          <h3 className={`font-semibold text-foreground tracking-[-0.01em] leading-snug mb-2 ${wide ? "text-lg md:text-xl" : "text-[15px]"}`}>
            {f.title}
          </h3>
          <p className={`text-muted-foreground leading-[1.65] ${wide ? "text-sm md:text-[15px]" : "text-[13px]"}`}>
            {f.description}
          </p>

          {/* Explore link */}
          <div className={`mt-4 flex items-center gap-1 text-[12px] font-medium ${f.c.linkText} transition-colors`}>
            Explore {f.tag}
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-150" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function FeaturesSection() {
  const [visualEditor, ai, renderer, plugin, teamSync, studio] = features;

  return (
    <section className="relative py-5 md:py-10 bg-background">
      <div className="container-layout">

        {/* Section header */}
        <div className="max-w-2xl mb-8 md:mb-10">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-[11px] font-mono text-muted-foreground uppercase tracking-[0.12em] mb-4"
          >
            04 / Core Features
          </motion.p>
          <motion.h2
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-[52px] font-bold tracking-[-0.025em] text-foreground leading-[1.06] mb-4"
          >
            Everything a modern CMS needs.
          </motion.h2>
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-base md:text-[17px] text-muted-foreground leading-[1.7] max-w-lg"
          >
            Six integrated features. One cohesive package. Zero lock-in.
          </motion.p>
        </div>

        {/* Row 1: Visual Editor (wide 2/3) + AI (1/3) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          <div className="sm:col-span-2">
            <FeatureCard f={visualEditor} i={3} />
          </div>
          <div>
            <FeatureCard f={ai} i={4} />
          </div>
        </div>

        {/* Row 2: Renderer + Plugin Engine + Team Sync (equal thirds) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <FeatureCard f={renderer} i={5} />
          <FeatureCard f={plugin} i={6} />
          <FeatureCard f={teamSync} i={7} />
        </div>

        {/* Row 3: Studio full width, horizontal layout */}
        <FeatureCard f={studio} i={8} wide />
      </div>
    </section>
  );
}
