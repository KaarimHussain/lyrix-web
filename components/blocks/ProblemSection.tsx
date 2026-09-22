"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] },
  }),
};

const pains = [
  {
    vendor: "Sanity",
    tag: "GROQ",
    line: "Another query language to learn, debug, and onboard teammates onto — forever.",
  },
  {
    vendor: "Payload",
    tag: "Config",
    line: "200 lines of field wiring and access control before your first block renders.",
  },
  {
    vendor: "Contentful",
    tag: "Pricing",
    line: "Free until you hit 5 users or 1M API calls. Then it's $300/mo.",
  },
];

type WireProps = {
  p1: MotionValue<number>;
  p2: MotionValue<number>;
  p3: MotionValue<number>;
  dots: MotionValue<number>;
};

function WireChaos({ p1, p2, p3, dots }: WireProps) {
  return (
    <svg
      viewBox="0 0 460 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <pattern id="prob-dots" x="0" y="0" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="13" cy="13" r="0.75" fill="currentColor" opacity="0.16" />
        </pattern>
      </defs>
      <rect width="460" height="400" fill="url(#prob-dots)" />

      {/* ── Static source nodes ── */}
      {/* Sanity */}
      <circle cx="70" cy="54" r="20" stroke="currentColor" strokeWidth="1" opacity="0.1" strokeDasharray="3 3" />
      <circle cx="70" cy="54" r="9" stroke="currentColor" strokeWidth="1.5" opacity="0.22" />
      <circle cx="70" cy="54" r="2.5" fill="currentColor" opacity="0.32" />
      <text x="70" y="30" textAnchor="middle" fill="currentColor" opacity="0.35"
        style={{ fontSize: 10, fontFamily: "monospace", letterSpacing: "0.05em" }}>Sanity</text>

      {/* Payload */}
      <circle cx="230" cy="54" r="20" stroke="currentColor" strokeWidth="1" opacity="0.1" strokeDasharray="3 3" />
      <circle cx="230" cy="54" r="9" stroke="currentColor" strokeWidth="1.5" opacity="0.22" />
      <circle cx="230" cy="54" r="2.5" fill="currentColor" opacity="0.32" />
      <text x="230" y="30" textAnchor="middle" fill="currentColor" opacity="0.35"
        style={{ fontSize: 10, fontFamily: "monospace", letterSpacing: "0.05em" }}>Payload</text>

      {/* Contentful */}
      <circle cx="390" cy="54" r="20" stroke="currentColor" strokeWidth="1" opacity="0.1" strokeDasharray="3 3" />
      <circle cx="390" cy="54" r="9" stroke="currentColor" strokeWidth="1.5" opacity="0.22" />
      <circle cx="390" cy="54" r="2.5" fill="currentColor" opacity="0.32" />
      <text x="390" y="30" textAnchor="middle" fill="currentColor" opacity="0.35"
        style={{ fontSize: 10, fontFamily: "monospace", letterSpacing: "0.05em" }}>Contentful</text>

      {/* Destination box */}
      <rect x="160" y="340" width="140" height="42" rx="9" stroke="currentColor" strokeWidth="1.5" opacity="0.26" />
      <rect x="164" y="344" width="132" height="34" rx="7" fill="currentColor" opacity="0.04" />
      <text x="230" y="365" textAnchor="middle" fill="currentColor" opacity="0.4"
        style={{ fontSize: 11, fontFamily: "monospace" }}>Your App</text>

      {/* ── Animated tangled paths ── */}

      {/* Path 1 — Sanity: curves far right, then back down to app */}
      <motion.path
        d="M 70,73 C 70,178 438,178 230,338"
        stroke="currentColor"
        strokeWidth="1.5"
        style={{ pathLength: p1, opacity: 0.36 }}
      />

      {/* Path 2 — Payload: curves far left, then back right to app */}
      <motion.path
        d="M 230,73 C 230,132 18,208 18,276 C 18,318 174,337 196,340"
        stroke="currentColor"
        strokeWidth="1.5"
        style={{ pathLength: p2, opacity: 0.36 }}
      />

      {/* Path 3 — Contentful: curves far left, CROSSES path 1 around (230, 178) */}
      <motion.path
        d="M 390,73 C 390,178 22,178 230,338"
        stroke="currentColor"
        strokeWidth="1.5"
        style={{ pathLength: p3, opacity: 0.36 }}
      />

      {/* ── Crossing indicator at ~(230, 178) ── */}
      <motion.path
        d="M 222,171 L 238,186"
        stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"
        style={{ pathLength: dots, opacity: 0.7 }}
      />
      <motion.path
        d="M 238,171 L 222,186"
        stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"
        style={{ pathLength: dots, opacity: 0.7 }}
      />

      {/* Adapter/complexity dots along paths */}
      <motion.circle cx="290" cy="120" r="3.5" stroke="currentColor" strokeWidth="1.2" fill="white" style={{ opacity: dots }} />
      <motion.circle cx="136" cy="114" r="3.5" stroke="currentColor" strokeWidth="1.2" fill="white" style={{ opacity: dots }} />
      <motion.circle cx="38" cy="250" r="3.5" stroke="currentColor" strokeWidth="1.2" fill="white" style={{ opacity: dots }} />
      <motion.circle cx="360" cy="248" r="3.5" stroke="currentColor" strokeWidth="1.2" fill="white" style={{ opacity: dots }} />
      <motion.circle cx="106" cy="302" r="3.5" stroke="currentColor" strokeWidth="1.2" fill="white" style={{ opacity: dots }} />

      {/* Ghost horizontal dashes — extra complexity */}
      <motion.path
        d="M 126,138 L 334,138"
        stroke="currentColor" strokeWidth="1" strokeDasharray="4 5"
        style={{ pathLength: dots, opacity: 0.09 }}
      />
    </svg>
  );
}

export function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "end 0.25"],
  });

  const p1 = useTransform(scrollYProgress, [0, 0.42], [0, 1]);
  const p2 = useTransform(scrollYProgress, [0.12, 0.56], [0, 1]);
  const p3 = useTransform(scrollYProgress, [0.26, 0.7], [0, 1]);
  const dots = useTransform(scrollYProgress, [0.55, 0.82], [0, 1]);

  return (
    <section ref={sectionRef} className="relative py-5 md:py-10 bg-background overflow-hidden">
      <div className="container-layout">
        <div className="h-px w-full bg-border mb-10 md:mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* ── Left: Content ── */}
          <div className="flex flex-col">
            <motion.p
              custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-[11px] font-mono text-muted-foreground uppercase tracking-[0.12em] mb-5"
            >
              01 / The Problem
            </motion.p>

            <motion.h2
              custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-[52px] font-bold tracking-[-0.025em] text-foreground leading-[1.06] mb-5"
            >
              You&apos;ve been here before.
            </motion.h2>

            <motion.p
              custom={2} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-[15px] md:text-[17px] text-muted-foreground leading-[1.75] mb-10 max-w-[420px]"
            >
              Sanity, Payload, and Contentful are solid tools. But they weren&apos;t
              built for App Router. You pay that tax on every sprint.
            </motion.p>

            <div className="flex flex-col divide-y divide-border">
              {pains.map((pain, i) => (
                <motion.div
                  key={pain.vendor}
                  custom={i + 3} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-2 w-[136px] shrink-0 pt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-destructive/50 shrink-0" />
                    <span className="text-[13px] font-semibold text-foreground leading-none">{pain.vendor}</span>
                    <span className="text-[10px] font-mono text-muted-foreground/45 border border-border px-1.5 py-0.5 rounded leading-none">{pain.tag}</span>
                  </div>
                  <p className="text-[13px] text-muted-foreground leading-relaxed">{pain.line}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              custom={6} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="flex items-center gap-2.5 mt-8"
            >
              <div className="h-px w-10 bg-border" />
              <span className="text-[13px] font-medium text-primary">Lyrix is the alternative.</span>
            </motion.div>
          </div>

          {/* ── Right: Wire art ── */}
          <div className="relative w-full aspect-[460/400] max-w-lg mx-auto lg:mx-0 text-foreground select-none">
            <WireChaos p1={p1} p2={p2} p3={p3} dots={dots} />
          </div>
        </div>
      </div>
    </section>
  );
}
