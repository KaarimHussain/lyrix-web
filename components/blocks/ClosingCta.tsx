"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";
import { Terminal, Copy, Check, ArrowRight } from "lucide-react";

export function ClosingCta() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("npx create-lyrix-app my-site");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      className="relative py-5 md:py-10 overflow-hidden flex flex-col items-center justify-center"
      style={{ backgroundColor: "oklch(0.13 0.01 85)" }}
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.55 0.12 155 / 0.12) 0%, transparent 70%)",
        }}
      />

      <div className="container-layout relative z-10 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-white/40 mb-8 select-none"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
          Open source · MIT License
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[1.04] mb-5"
          style={{ color: "oklch(0.98 0.01 85)" }}
        >
          Start in{" "}
          <span style={{ color: "oklch(0.72 0.14 155)" }}>5 minutes.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl mb-10 max-w-md leading-[1.6]"
          style={{ color: "oklch(0.65 0.01 85)" }}
        >
          Scaffold a full Lyrix project with the visual editor, block registry,
          and renderer pre-wired.
        </motion.p>

        {/* CLI command */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8"
        >
          <button
            onClick={handleCopy}
            className="group inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-white/20 transition-all duration-200 font-mono text-sm"
            style={{ color: "oklch(0.75 0.01 85)" }}
          >
            <Terminal className="w-3.5 h-3.5 shrink-0" style={{ color: "oklch(0.72 0.14 155)" }} />
            <span>
              <span style={{ color: "oklch(0.4 0.01 85)" }} className="select-none">$ </span>
              npx create-lyrix-app my-site
            </span>
            <span className="ml-1 transition-colors" style={{ color: "oklch(0.4 0.01 85)" }}>
              {copied ? (
                <Check className="w-3.5 h-3.5" style={{ color: "oklch(0.72 0.14 155)" }} />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </span>
          </button>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
        >
          <Link href="/register">
            <Button
              size="lg"
              className="h-11 px-7 gap-2 text-sm font-medium rounded-lg w-full sm:w-auto"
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
              size="lg"
              variant="outline"
              className="h-11 px-7 text-sm font-medium rounded-lg border-white/10 bg-white/5 hover:bg-white/8 w-full sm:w-auto"
              style={{ color: "oklch(0.65 0.01 85)" }}
            >
              View the open-source starter ↗
            </Button>
          </a>
        </motion.div>

        {/* Footer meta */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center gap-3 mt-14 text-xs font-mono"
          style={{ color: "oklch(0.38 0.01 85)" }}
        >
          <span>MIT License</span>
          <span>·</span>
          <span>© {new Date().getFullYear()} Lyrix</span>
          <span>·</span>
          <span>No credit card required</span>
        </motion.div>
      </div>
    </section>
  );
}
