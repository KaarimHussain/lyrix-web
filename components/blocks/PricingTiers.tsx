"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Cloud, Github, Server } from "lucide-react";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Open Source",
    icon: Github,
    price: "Free",
    description: "Self-host Lyrix in your own Next.js project. Your code, data, deployment, and AI provider stay under your control.",
    features: [
      "Visual editor, block registry, and native renderer",
      "Local .lyrix.db content storage",
      "Lyrix AI with a local/custom model or your own API key",
      "Self-host anywhere with the starter template",
    ],
    productFeatures: [
      ["Visual Editor", "bg-blue-500/12 text-blue-700 border-blue-500/25"],
      ["Renderer", "bg-emerald-500/12 text-emerald-700 border-emerald-500/25"],
      ["Plugin Engine", "bg-amber-500/14 text-amber-700 border-amber-500/25"],
      ["Lyrix AI · local/BYOK", "bg-purple-500/12 text-purple-700 border-purple-500/25"],
    ],
    surface: "from-blue-500/[0.07] via-background to-emerald-500/[0.05]",
    buttonText: "View on GitHub",
    href: "https://github.com/KaarimHussain/lyrix-starter",
    badge: "SELF-HOSTED",
    highlight: false,
  },
  {
    name: "Lyrix Cloud",
    icon: Cloud,
    price: "$29",
    period: "/month",
    description: "The managed Lyrix workspace for teams that want shared projects, cloud operations, and a faster path from draft to production.",
    features: [
      "Everything in the open-source starter",
      "Cloud project dashboard and managed workspace",
      "Team collaboration, permissions, and activity history",
      "Managed project sync, support, and cloud-only services",
    ],
    productFeatures: [
      ["Visual Editor", "bg-blue-500/12 text-blue-700 border-blue-500/25"],
      ["Renderer", "bg-emerald-500/12 text-emerald-700 border-emerald-500/25"],
      ["Lyrix AI · managed", "bg-purple-500/12 text-purple-700 border-purple-500/25"],
      ["Team Sync", "bg-slate-500/12 text-slate-700 border-slate-500/25"],
      ["Studio", "bg-rose-500/12 text-rose-700 border-rose-500/25"],
    ],
    surface: "from-purple-500/[0.08] via-background to-rose-500/[0.07]",
    buttonText: "Start with Cloud",
    href: "/register",
    badge: "MANAGED SUBSCRIPTION",
    highlight: true,
  },
  {
    name: "Cloud for Teams",
    icon: Server,
    price: "Custom",
    description: "For organizations that need tailored onboarding, governance, and support around a shared Lyrix Cloud workspace.",
    features: [
      "Everything in Lyrix Cloud",
      "Advanced team setup and workspace guidance",
      "Priority support and implementation help",
      "A plan shaped around your organization",
    ],
    productFeatures: [
      ["All Lyrix features", "bg-primary/10 text-primary border-primary/25"],
      ["Team Sync", "bg-slate-500/12 text-slate-700 border-slate-500/25"],
      ["Studio", "bg-rose-500/12 text-rose-700 border-rose-500/25"],
    ],
    surface: "from-amber-500/[0.07] via-background to-rose-500/[0.05]",
    buttonText: "Talk to us",
    href: "/register",
    badge: "TEAM PLAN",
    highlight: false,
  },
];

export function PricingTiers() {
  return (
    <section className="relative bg-background py-16 md:py-24">
      <div className="container-layout">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-primary">Two ways to use Lyrix</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            The editor, renderer, and bring-your-own-AI workflow are available in the open-source starter. Lyrix Cloud adds the managed services that teams need to work together.
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {tiers.map((tier, index) => {
            const Icon = tier.icon;
            return (
              <motion.article
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`relative flex flex-col overflow-hidden rounded-2xl border bg-gradient-to-br p-7 ${tier.surface} ${tier.highlight ? "border-primary shadow-[0_18px_45px_-28px_oklch(0.55_0.12_155_/_0.6)]" : "border-border"}`}
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-mono tracking-wide text-muted-foreground"><Icon className="h-4 w-4 text-primary" />{tier.badge}</span>
                  {tier.highlight && <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">Cloud</span>}
                </div>
                <h2 className="text-xl font-semibold text-foreground">{tier.name}</h2>
                <p className="mt-2 min-h-20 text-sm leading-relaxed text-muted-foreground">{tier.description}</p>
                <div className="mt-5">
                  <p className="mb-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Included product features</p>
                  <div className="flex flex-wrap gap-1.5">
                    {tier.productFeatures.map(([feature, color]) => (
                      <span key={feature} className={`rounded-full border px-2 py-1 text-[10px] font-semibold ${color}`}>{feature}</span>
                    ))}
                  </div>
                </div>
                <div className="my-7 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-foreground">{tier.price}</span>
                  {tier.period && <span className="text-sm text-muted-foreground">{tier.period}</span>}
                </div>
                <ul className="mb-8 flex flex-1 flex-col gap-3 border-t border-border pt-6">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm leading-snug text-foreground/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button asChild variant={tier.highlight ? "default" : "outline"} className="h-11 w-full rounded-lg">
                  <a href={tier.href} target={tier.href.startsWith("http") ? "_blank" : undefined} rel={tier.href.startsWith("http") ? "noreferrer" : undefined}>
                    {tier.buttonText} <ArrowUpRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
