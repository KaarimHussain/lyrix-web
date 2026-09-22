"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue, type Variants } from "framer-motion";
import { Check } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] },
  }),
};

const solutions = [
  {
    title: "App Router native",
    description:
      "No adapters, no custom hooks. getPage() returns typed JSON. Server Components by default.",
  },
  {
    title: "No query language",
    description:
      "defineBlock() is the entire API — schema and render function in one typed object.",
  },
  {
    title: "Self-hosted free tier",
    description:
      ".lyrix.db lives in your repo. Git-tracked, zero infra, deploys anywhere Next.js does.",
  },
];

type FlowProps = {
  spine: MotionValue<number>;
  b1: MotionValue<number>;
  b2: MotionValue<number>;
  b3: MotionValue<number>;
  b4: MotionValue<number>;
};

const GREEN = "oklch(0.55 0.12 155)";
const GREEN_FILL = "oklch(0.55 0.12 155 / 0.07)";

function WireFlow({ spine, b1, b2, b3, b4 }: FlowProps) {
  return (
    <svg
      viewBox="0 0 460 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <pattern id="sol-dots" x="0" y="0" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="13" cy="13" r="0.75" fill="currentColor" opacity="0.16" />
        </pattern>
      </defs>
      <rect width="460" height="460" fill="url(#sol-dots)" />

      {/* Central spine */}
      <motion.path
        d="M 230,32 L 230,428"
        stroke="currentColor" strokeWidth="1"
        style={{ pathLength: spine, opacity: 0.16 }}
      />

      {/* ── Box 1: defineBlock() ── green */}
      <motion.rect
        x="148" y="38" width="164" height="48" rx="10"
        stroke={GREEN} strokeWidth="1.5" fill={GREEN_FILL}
        style={{ pathLength: b1 }}
      />
      <motion.g style={{ opacity: b1 }}>
        <text x="230" y="69" textAnchor="middle" fill={GREEN}
          style={{ fontSize: 12, fontFamily: "monospace", fontWeight: 600 }}>
          defineBlock()
        </text>
      </motion.g>

      {/* Arrow 1 → 2 */}
      <motion.path d="M 230,86 L 230,154" stroke="currentColor" strokeWidth="1.5"
        style={{ pathLength: b1, opacity: 0.28 }} />
      <motion.path d="M 223,148 L 230,158 L 237,148" stroke="currentColor" strokeWidth="1.5" fill="none"
        style={{ pathLength: b1, opacity: 0.28 }} />

      {/* ── Box 2: .lyrix.db ── muted */}
      <motion.rect
        x="148" y="162" width="164" height="48" rx="10"
        stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.03"
        style={{ pathLength: b2, opacity: 0.32 }}
      />
      <motion.g style={{ opacity: b2 }}>
        <text x="230" y="193" textAnchor="middle" fill="currentColor" opacity="0.5"
          style={{ fontSize: 12, fontFamily: "monospace" }}>
          .lyrix.db
        </text>
      </motion.g>

      {/* Arrow 2 → 3 */}
      <motion.path d="M 230,210 L 230,278" stroke="currentColor" strokeWidth="1.5"
        style={{ pathLength: b2, opacity: 0.28 }} />
      <motion.path d="M 223,272 L 230,282 L 237,272" stroke="currentColor" strokeWidth="1.5" fill="none"
        style={{ pathLength: b2, opacity: 0.28 }} />

      {/* ── Box 3: LyrixRenderer ── muted */}
      <motion.rect
        x="148" y="286" width="164" height="48" rx="10"
        stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.03"
        style={{ pathLength: b3, opacity: 0.32 }}
      />
      <motion.g style={{ opacity: b3 }}>
        <text x="230" y="317" textAnchor="middle" fill="currentColor" opacity="0.5"
          style={{ fontSize: 12, fontFamily: "monospace" }}>
          LyrixRenderer
        </text>
      </motion.g>

      {/* Arrow 3 → 4 */}
      <motion.path d="M 230,334 L 230,382" stroke="currentColor" strokeWidth="1.5"
        style={{ pathLength: b3, opacity: 0.28 }} />
      <motion.path d="M 223,376 L 230,386 L 237,376" stroke="currentColor" strokeWidth="1.5" fill="none"
        style={{ pathLength: b3, opacity: 0.28 }} />

      {/* ── Box 4: Next.js Page ── green, wider */}
      <motion.rect
        x="108" y="388" width="244" height="56" rx="12"
        stroke={GREEN} strokeWidth="2" fill={GREEN_FILL}
        style={{ pathLength: b4 }}
      />
      <motion.g style={{ opacity: b4 }}>
        <text x="230" y="423" textAnchor="middle" fill={GREEN}
          style={{ fontSize: 13, fontFamily: "monospace", fontWeight: 700 }}>
          Next.js Page
        </text>
      </motion.g>

      {/* ── Decorative side branches ── */}
      <motion.path d="M 148,62 L 82,62"  stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" style={{ pathLength: b1, opacity: 0.14 }} />
      <motion.path d="M 312,62 L 378,62" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" style={{ pathLength: b1, opacity: 0.14 }} />
      <motion.path d="M 148,186 L 82,186"  stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" style={{ pathLength: b2, opacity: 0.14 }} />
      <motion.path d="M 312,186 L 378,186" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" style={{ pathLength: b2, opacity: 0.14 }} />
      <motion.path d="M 148,310 L 82,310"  stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" style={{ pathLength: b3, opacity: 0.14 }} />
      <motion.path d="M 312,310 L 378,310" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" style={{ pathLength: b3, opacity: 0.14 }} />

      {/* Branch endpoint dots */}
      <motion.circle cx="82"  cy="62"  r="3" fill="currentColor" style={{ opacity: b1 }} opacity="0.18" />
      <motion.circle cx="378" cy="62"  r="3" fill="currentColor" style={{ opacity: b1 }} opacity="0.18" />
      <motion.circle cx="82"  cy="186" r="3" fill="currentColor" style={{ opacity: b2 }} opacity="0.18" />
      <motion.circle cx="378" cy="186" r="3" fill="currentColor" style={{ opacity: b2 }} opacity="0.18" />
      <motion.circle cx="82"  cy="310" r="3" fill="currentColor" style={{ opacity: b3 }} opacity="0.18" />
      <motion.circle cx="378" cy="310" r="3" fill="currentColor" style={{ opacity: b3 }} opacity="0.18" />
    </svg>
  );
}

export function SolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "end 0.25"],
  });

  const spine = useTransform(scrollYProgress, [0, 0.75], [0, 1]);
  const b1    = useTransform(scrollYProgress, [0.05, 0.34], [0, 1]);
  const b2    = useTransform(scrollYProgress, [0.22, 0.51], [0, 1]);
  const b3    = useTransform(scrollYProgress, [0.38, 0.67], [0, 1]);
  const b4    = useTransform(scrollYProgress, [0.54, 0.82], [0, 1]);

  return (
    <section ref={sectionRef} className="relative py-5 md:py-10 bg-background overflow-hidden">
      <div className="container-layout">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* ── Left: Content ── */}
          <div className="flex flex-col">
            <motion.p
              custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-[11px] font-mono text-muted-foreground uppercase tracking-[0.12em] mb-5"
            >
              02 / How Lyrix Works
            </motion.p>

            <motion.h2
              custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-[52px] font-bold tracking-[-0.025em] text-foreground leading-[1.06] mb-5"
            >
              Blocks are code.<br />Pages are data.
            </motion.h2>

            <motion.p
              custom={2} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-[15px] md:text-[17px] text-muted-foreground leading-[1.75] mb-10 max-w-[420px]"
            >
              Lyrix maps directly to how Next.js works — no adapters, no vendor APIs,
              no new abstractions between your components and your content.
            </motion.p>

            <div className="flex flex-col divide-y divide-border">
              {solutions.map((sol, i) => (
                <motion.div
                  key={sol.title}
                  custom={i + 3} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-primary" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-foreground mb-1">{sol.title}</p>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">{sol.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Right: Wire flow ── */}
          <div className="relative w-full aspect-square max-w-lg mx-auto lg:mx-0 text-foreground select-none">
            <WireFlow spine={spine} b1={b1} b2={b2} b3={b3} b4={b4} />
          </div>
        </div>
      </div>
    </section>
  );
}
