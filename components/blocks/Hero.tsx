"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Terminal, FileJson, Layers, Blocks, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("npx create-lyrix-app my-site");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-28 pb-0 overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute inset-0 bg-dot-grid opacity-50" />
      <div className="absolute inset-0 radial-glow" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      <div className="relative container-layout">
        {/* Hero copy block */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/25 bg-primary/6 text-primary text-xs font-medium mb-7 select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
              Open Source · App Router Native · Self-hosted free
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="text-5xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.03em] text-foreground leading-[1.04] mb-5"
          >
            The CMS that actually{" "}
            <span className="relative inline-block text-primary">
              speaks App Router
              <svg
                className="absolute -bottom-1.5 left-0 w-full"
                height="5"
                viewBox="0 0 300 5"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 4 Q 75 0 150 3.5 Q 225 7 300 3.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.35"
                />
              </svg>
            </span>
            .
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="text-base sm:text-[17px] text-muted-foreground max-w-[580px] leading-[1.7] mb-8"
          >
            Stop fighting adapters, GROQ, and cloud lock-in. Lyrix runs natively inside your
            Next.js project — visual block editor, no proprietary query language, one{" "}
            <code className="text-foreground/80 font-mono text-[13px] bg-muted border border-border px-1.5 py-0.5 rounded">
              .lyrix.db
            </code>{" "}
            file. Zero setup.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center gap-3 mb-5"
          >
            <Link href="/register">
              <Button
                size="lg"
                className="h-11 px-6 gap-2 text-sm font-medium rounded-lg shadow-sm"
              >
                Start building
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a
              href="https://github.com/KaarimHussain/lyrix-starter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                size="lg"
                className="h-11 px-6 gap-2 text-sm font-medium rounded-lg bg-white shadow-sm"
              >
                <Star className="w-4 h-4" />
                Star on GitHub
              </Button>
            </a>
          </motion.div>

          {/* CLI command */}
          <motion.div variants={fadeUp}>
            <button
              onClick={handleCopy}
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-lg border border-border bg-white/80 backdrop-blur-sm shadow-sm hover:border-primary/40 hover:shadow-md transition-all duration-200 font-mono text-sm text-muted-foreground"
            >
              <Terminal className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>
                <span className="text-muted-foreground/40 select-none">$ </span>
                npx create-lyrix-app my-site
              </span>
              <span className="ml-1 text-muted-foreground/40 group-hover:text-primary transition-colors">
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-primary" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Editor mockup */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-14 max-w-5xl mx-auto"
        >
          <EditorMockup />
        </motion.div>
      </div>
    </section>
  );
}

function EditorMockup() {
  return (
    <div className="rounded-xl border border-border/80 shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12)] overflow-hidden bg-white">
      {/* Browser chrome */}
      <div className="h-10 bg-[#f5f5f4] border-b border-border flex items-center px-4 gap-3 shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-2 bg-white border border-border rounded px-3 h-6 text-[11px] text-muted-foreground w-52 justify-center select-none">
            localhost:3000/lx-admin/editor
          </div>
        </div>
        <div className="w-16" />
      </div>

      {/* Editor shell */}
      <div className="flex" style={{ height: 440 }}>

        {/* ── Sidebar ── */}
        <aside className="w-[192px] border-r border-border bg-[#fafaf9] flex flex-col shrink-0">
          {/* Logo row */}
          <div className="h-11 border-b border-border flex items-center px-3.5 gap-2 shrink-0">
            <div className="w-5 h-5 rounded-md bg-primary flex items-center justify-center shrink-0">
              <Blocks className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="text-[11px] font-semibold text-foreground">lx-admin</span>
            <div className="ml-auto text-[10px] text-muted-foreground/50 font-mono">v1.0</div>
          </div>

          {/* Nav */}
          <div className="flex-1 overflow-hidden p-2 space-y-3">
            {/* Pages group */}
            <div>
              <div className="text-[10px] font-semibold text-muted-foreground/50 uppercase tracking-[0.08em] px-2 mb-1">
                Pages
              </div>
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about", active: true },
                { name: "Blog", path: "/blog" },
                { name: "Contact", path: "/contact" },
              ].map((p) => (
                <div
                  key={p.name}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] mb-px cursor-default select-none ${p.active
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-muted-foreground"
                    }`}
                >
                  <FileJson className="w-3 h-3 shrink-0 opacity-70" />
                  <span>{p.name}</span>
                  {p.active && (
                    <span className="ml-auto text-[9px] bg-primary/15 text-primary px-1 rounded font-mono">
                      editing
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Blocks group */}
            <div>
              <div className="text-[10px] font-semibold text-muted-foreground/50 uppercase tracking-[0.08em] px-2 mb-1">
                Blocks
              </div>
              {["HeroBlock", "TeamGrid", "FeatureList", "CTABanner"].map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] text-muted-foreground cursor-default select-none mb-px"
                >
                  <Layers className="w-3 h-3 shrink-0 opacity-60" />
                  {b}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* ── Canvas ── */}
        <div className="flex-1 flex flex-col bg-[#efefed] overflow-hidden">
          {/* Toolbar */}
          <div className="h-10 bg-white border-b border-border flex items-center px-4 gap-3 justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-foreground">About</span>
              <span className="text-[11px] text-muted-foreground font-mono">/about</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-6 px-3 rounded-md border border-border bg-white text-[10px] font-medium text-muted-foreground flex items-center cursor-default select-none">
                Preview
              </div>
              <div className="h-6 px-3 rounded-md bg-primary text-primary-foreground text-[10px] font-semibold flex items-center cursor-default select-none">
                Save
              </div>
            </div>
          </div>

          {/* Page canvas */}
          <div className="flex-1 overflow-hidden flex items-start justify-center p-5">
            <div className="w-full max-w-md rounded-xl bg-white border border-border/60 shadow-sm overflow-hidden">

              {/* Hero block — selected */}
              <div className="relative border-2 border-primary/40 rounded-t-xl bg-primary/[0.03] px-5 py-5 cursor-pointer">
                <div className="absolute -top-2.5 left-3.5 bg-primary text-primary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wide uppercase select-none">
                  Hero
                </div>
                {/* Eyebrow */}
                <div className="h-2 bg-primary/20 rounded-full w-16 mb-2.5" />
                {/* Headline */}
                <div className="h-4 bg-foreground/15 rounded w-52 mb-1.5" />
                <div className="h-4 bg-foreground/10 rounded w-36 mb-3.5" />
                {/* Body */}
                <div className="space-y-1.5 mb-4">
                  <div className="h-2 bg-foreground/7 rounded w-full" />
                  <div className="h-2 bg-foreground/7 rounded w-11/12" />
                  <div className="h-2 bg-foreground/7 rounded w-3/4" />
                </div>
                {/* Buttons */}
                <div className="flex gap-2">
                  <div className="h-7 bg-primary/80 rounded-lg w-24 shadow-sm" />
                  <div className="h-7 border border-border rounded-lg w-20 bg-white/70" />
                </div>
              </div>

              {/* Feature block */}
              <div className="border-x border-b border-border/60 px-5 py-4 bg-white">
                <div className="h-2.5 bg-foreground/12 rounded w-32 mb-3" />
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="h-6 w-6 bg-primary/10 rounded-md" />
                      <div className="h-2 bg-foreground/12 rounded w-full" />
                      <div className="h-1.5 bg-foreground/7 rounded w-5/6" />
                      <div className="h-1.5 bg-foreground/7 rounded w-3/4" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats block */}
              <div className="border-x border-b border-border/60 px-5 py-3.5 bg-[#fafaf9]">
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[["10k+", "Developers"], ["99%", "Uptime"], ["v1.0", "Stable"]].map(
                    ([val, label]) => (
                      <div key={val}>
                        <div className="text-sm font-bold text-foreground mb-0.5">{val}</div>
                        <div className="h-1.5 bg-foreground/10 rounded w-10 mx-auto" />
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Add block button */}
              <div className="border-x border-b border-border/60 border-dashed px-5 py-3 flex items-center justify-center bg-transparent">
                <span className="text-[10px] text-muted-foreground/50 select-none">
                  + Add block
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Properties panel ── */}
        <aside className="w-[176px] border-l border-border bg-white flex flex-col shrink-0">
          <div className="h-10 border-b border-border flex items-center px-4 shrink-0">
            <span className="text-[11px] font-semibold text-foreground">Properties</span>
          </div>
          <div className="flex-1 overflow-hidden p-3 space-y-3">
            <div>
              <div className="text-[9px] text-muted-foreground/50 uppercase tracking-[0.08em] font-semibold mb-1">
                Block type
              </div>
              <div className="text-[11px] font-semibold text-primary bg-primary/8 border border-primary/15 px-2 py-1 rounded-md">
                Hero
              </div>
            </div>
            {[
              { label: "Eyebrow", value: "Our story" },
              { label: "Title", value: "Who we are" },
              { label: "Layout", value: "centered" },
              { label: "Style", value: "default" },
            ].map((prop) => (
              <div key={prop.label}>
                <div className="text-[9px] text-muted-foreground/50 uppercase tracking-[0.08em] font-semibold mb-1">
                  {prop.label}
                </div>
                <div className="text-[11px] border border-border rounded-md px-2 py-1 bg-[#fafaf9] text-foreground/60 truncate">
                  {prop.value}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Bottom status bar */}
      <div className="h-7 bg-[#f5f5f4] border-t border-border flex items-center px-4 gap-4 shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-[10px] text-muted-foreground select-none">Saved · lx-prj-a3f9b12</span>
        </div>
        <div className="ml-auto text-[10px] text-muted-foreground/50 select-none font-mono">
          4 blocks · /about
        </div>
      </div>
    </div>
  );
}
