"use client";
import { useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Footer } from "@/components/blocks/Footer";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  Layers,
  MousePointer2,
  Monitor,
  Smartphone,
  Code2,
  Check,
  Sparkles,
  Zap,
  Blocks,
  Users2,
  Activity,
} from "lucide-react";
import s from "./landing-page.module.css";

const steps = [
  {
    title: "Bring your components.",
    text: "Register the React components your team already uses as reusable Lyrix blocks. Nothing is locked away behind a proprietary format.",
    label: "01 / YOUR BLOCK LIBRARY",
    result: "Components ready to compose",
    heading: "Shape your\nblock library.",
  },
  {
    title: "Compose the page visually.",
    text: "Arrange blocks, refine content, and see the page take shape in one visual canvas—without interrupting the underlying codebase.",
    label: "02 / VISUAL CANVAS",
    result: "A page your team can refine together",
    heading: "Compose your\nnext page.",
  },
  {
    title: "Ship with your stack.",
    text: "Lyrix renders through your App Router project, so the result stays fast, deployable, and completely under your team’s control.",
    label: "03 / NATIVE DELIVERY",
    result: "Production-ready on your own stack",
    heading: "Ship it with\nyour stack.",
  },
];
const coreFeatures = [
  {
    name: "Visual Editor",
    slug: "visual-editor",
    color: "var(--color-blue-500)",
    Icon: MousePointer2,
    tag: "YOUR CREATIVE CANVAS",
    description: "Compose a page. Make every detail yours.",
    detail: "Drag. Arrange. Create.",
    glyph: "Aa",
    status: "Explore the editor",
  },
  {
    name: "Lyrix AI",
    slug: "lyrix-ai",
    color: "var(--color-purple-500)",
    Icon: Sparkles,
    tag: "A CREATIVE COMPANION",
    description: "A little help for your next big idea.",
    detail: "From a spark to a starting point.",
    glyph: "✧",
    status: "In development",
  },
  {
    name: "Renderer",
    slug: "renderer",
    color: "var(--color-emerald-500)",
    Icon: Zap,
    tag: "REAL REACT. REAL CONTROL.",
    description: "Your blocks. Your code. Your website.",
    detail: "Content → components → page",
    glyph: "</>",
    status: "Meet the renderer",
  },
  {
    name: "Plugin Engine",
    slug: "plugin-engine",
    color: "var(--color-amber-500)",
    Icon: Blocks,
    tag: "ROOM TO MAKE IT YOURS",
    description: "A foundation for your own extensions.",
    detail: "One idea. More possibilities.",
    glyph: "+",
    status: "In development",
  },
  {
    name: "Team Sync",
    slug: "team-sync",
    color: "var(--color-slate-500)",
    Icon: Users2,
    tag: "BETTER, TOGETHER",
    description: "A shared vision for editors and developers.",
    detail: "Different minds. Same page.",
    glyph: "↗",
    status: "In development",
  },
  {
    name: "Studio",
    slug: "studio",
    color: "var(--color-rose-500)",
    Icon: Activity,
    tag: "A HOME FOR YOUR WORK",
    description: "Bring your pages and reusable blocks together.",
    detail: "Your next project starts here.",
    glyph: "▦",
    status: "Explore Studio",
  },
];
const sectionReveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55 },
};
export default function LandingPage() {
  const [step, setStep] = useState(0),
    [mobile, setMobile] = useState(false);
  return (
    <main className={s.page}>
      <a className={s.skip} href="#main-content">
        Skip to content
      </a>
      <motion.section className={s.hero} id="main-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        <div className={s.heroCopy}>
          <div className={s.eyebrow}>
            <span /> A little less friction. A lot more possibility.
          </div>
          <h1>
            Your next great website.
            <br />
            <em>Without the weight.</em>
          </h1>
          <p>
            A visual canvas for your ideas. Real code underneath. <br />
            Meet Lyrix, the website builder that gives creativity room to
            breathe.
          </p>
          <div className={s.actions}>
            <Button asChild>
              <Link href="/register">
                Start building <ArrowUpRight size={17} />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href="#product">
                Explore the builder <ArrowRight size={17} />
              </a>
            </Button>
          </div>
          <span className={s.micro}>Built for the way you want to create.</span>
        </div>
        <div className={s.landscape}>
          <Image
            src="/images/lyrix-landscape.png"
            alt="Misty green mountains overlooking a quiet lake at dawn"
            fill
            priority
            sizes="100vw"
          />
          <div className={s.landscapeShade} />
          <span className={s.landscapeCaption}>
            A NEW PERSPECTIVE ON BUILDING FOR THE WEB
          </span>
        </div>
        <div className={s.editorWrap} id="product">
          <div className={s.editor}>
            <div className={s.editorBar}>
              <div>
                <b>✳</b>
                <strong>Evergreen</strong>
                <span>/ &nbsp; Home</span>
              </div>
              <div className={s.previewToggle}>
                <button
                  onClick={() => setMobile(false)}
                  aria-label="Desktop preview"
                  aria-pressed={!mobile}
                >
                  <Monitor size={15} />
                </button>
                <button
                  onClick={() => setMobile(true)}
                  aria-label="Mobile preview"
                  aria-pressed={mobile}
                >
                  <Smartphone size={15} />
                </button>
              </div>
              <span className={s.saved}>
                <Check size={12} /> Illustrative editor preview
              </span>
            </div>
            <div className={s.editorBody}>
              <aside className={s.editorSidebar}>
                <div className={s.sidebarTitle}>
                  LAYERS <Plus size={13} />
                </div>
                {[
                  "Navigation",
                  "Hero section",
                  "Heading",
                  "Description",
                  "Call to action",
                  "The experience",
                  "Footer",
                ].map((item, i) => (
                  <div
                    key={item}
                    className={`${s.layer} ${i === 1 ? s.layerActive : ""}`}
                  >
                    <Layers size={13} />
                    {item}
                  </div>
                ))}
                <span className={s.sidebarBottom}>A home for your ideas.</span>
              </aside>
              <div className={s.canvasArea}>
                <div className={`${s.canvas} ${mobile ? s.mobileCanvas : ""}`}>
                  <Image
                    src="/images/lyrix-coast.webp"
                    alt=""
                    fill
                    sizes="(max-width: 700px) 90vw, 65vw"
                  />
                  <div className={s.canvasOverlay} />
                  <div className={s.sampleNav}>
                    <span>evergreen®</span>
                    <span>Places &nbsp; Our story &nbsp; ↗</span>
                  </div>
                  <div className={s.sampleContent}>
                    <span>{steps[step].label}</span>
                    <h2>{steps[step].heading}</h2>
                    <span className={s.sampleCta}>Find your escape ↗</span>
                  </div>
                  <span className={s.selectionLabel}>Hero section</span>
                  <span className={s.cursor}>
                    <MousePointer2 size={18} fill="currentColor" /> You, in your
                    element
                  </span>
                </div>
              </div>
              <aside className={s.inspector}>
                <span className={s.sidebarTitle}>SECTION</span>
                <strong>Make it yours</strong>
                <label>Layout</label>
                <div>↔ &nbsp; Full width</div>
                <label>Spacing</label>
                <div>32 / 64 / 32</div>
                <label>Background</label>
                <div>◼ &nbsp; Coast / mist</div>
                <label>Typography</label>
                <div>Editorial serif</div>
              </aside>
            </div>
          </div>
          <div className={s.previewFoot}>
            <span>● &nbsp; A visual canvas. A real website.</span>
            <a href="#how-it-works">Take a closer look ↓</a>
          </div>
        </div>
      </motion.section>
      <motion.section
        className={s.featureSection}
        aria-labelledby="core-features-title"
        {...sectionReveal}
      >
        <div className={s.featureIntro}>
          <span className={s.sectionLabel}>
            THE BUILDING BLOCKS OF SOMETHING GREAT
          </span>
          <h2 id="core-features-title">
            A little more <em>possibility.</em>
          </h2>
          <p>One creative toolkit. Plenty of ways to make your mark.</p>
        </div>
        <div
          className={s.featureRail}
          role="region"
          aria-label="Core functionalities — scroll to explore"
          tabIndex={0}
        >
          {coreFeatures.map(
            (
              {
                name,
                slug,
                color,
                Icon,
                tag,
                description,
                detail,
                glyph,
                status,
              },
              index,
            ) => (
              <motion.div
                key={slug}
                className={s.featureCardMotion}
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <Link
                  href={`/features/${slug}`}
                  className={s.featureCard}
                  style={
                    {
                      "--feature-color": color,
                      "--card-rotation": `${[-4, 2, -3, 3, -2, 4][index]}deg`,
                    } as CSSProperties
                  }
                >
                  <span className={s.featureTag}>{tag}</span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className={s.featureArtwork} aria-hidden="true">
                    <div className={s.artOrbit} />
                    <div className={s.featureTile}>
                      <span className={s.tileToolbar}>
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className={s.featureGlyph}>{glyph}</span>
                      <span className={s.tileLines}>
                        <i />
                        <i />
                      </span>
                    </div>
                    <span className={s.featureIcon}>
                      <Icon size={28} strokeWidth={1.5} />
                    </span>
                    <span className={s.featureDetail}>{detail}</span>
                  </div>
                  <span className={s.featureCardFooter}>
                    {status}
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              </motion.div>
            ),
          )}
        </div>
      </motion.section>
      <motion.section className={s.agencies} aria-label="Built by Klyron Studio" {...sectionReveal}>
        <p>BUILT BY</p>
        <div className={s.agencyNames}>
          <a
            className={s.studioCredit}
            href="https://www.klyronstudio.com/"
            target="_blank"
            rel="noreferrer"
          >
            <Image src="/images/klyron-logo.png" alt="Klyron Studio" width={42} height={42} />
            <span>Klyron Studio</span>
          </a>
        </div>
        <small>
          A Karachi-based duo building open-source tools for the modern web.
        </small>
      </motion.section>
      <motion.section className={`${s.section} ${s.manifesto}`} {...sectionReveal}>
        <span className={s.sectionLabel}>01 / WHY LYRIX EXISTS</span>
        <div>
          <h2>
            Build visually.
            <br />
            Keep your <em>code yours.</em>
          </h2>
          <p>
            Lyrix gives teams a visual way to compose pages with the React
            components they already trust. It removes the handoff between
            design and development without taking ownership of your code,
            content, or deployment.
          </p>
          <ul className={s.manifestoPoints}>
            <li>Shape pages in a visual canvas.</li>
            <li>Render with real App Router components.</li>
            <li>Keep every block and page in your project.</li>
          </ul>
          <a className={s.inlineLink} href="#how-it-works">
            See how Lyrix works <ArrowUpRight size={17} />
          </a>
        </div>
      </motion.section>
      <motion.section className={`${s.section} ${s.workflow}`} id="how-it-works" {...sectionReveal}>
        <div className={s.sectionHeading}>
          <div>
            <span className={s.sectionLabel}>
              02 / FROM COMPONENT TO LIVE PAGE
            </span>
            <h2>
              A clearer path from
              <br />
              <em>idea to live site.</em>
            </h2>
          </div>
          <p>
            Three steps. One native Next.js workflow.
            <br />
            No handoff between the canvas and your code.
          </p>
        </div>
        <div className={s.workflowGrid}>
          <div className={s.steps}>
            {steps.map((item, i) => (
              <button
                key={item.title}
                className={step === i ? s.activeStep : ""}
                onClick={() => setStep(i)}
                aria-pressed={step === i}
              >
                <span>0{i + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  {step === i && <p>{item.text}</p>}
                </div>
                <ArrowUpRight size={18} />
              </button>
            ))}
          </div>
          <div className={`${s.workflowArt} ${s[`workflowArt${step}`]}`}>
            <div className={s.artLabel}>
              ● &nbsp; {steps[step].label}
            </div>
            <div className={s.productCard}>
              <div className={s.productBar}>
                <span>✳ lyrix</span>
                <span>{step === 0 ? "blocks.tsx" : step === 1 ? "/home" : "deploy"}</span>
              </div>
              {step === 0 && (
                <div className={s.blockLibrary}>
                  <span>COMPONENT REGISTRY</span>
                  {["Hero", "Feature grid", "Call to action"].map((block) => (
                    <div key={block}><Blocks size={15} /> {block}<Check size={14} /></div>
                  ))}
                </div>
              )}
              {step === 1 && (
                <div className={s.canvasPreview}>
                  <span>HOME PAGE</span>
                  <strong>Build pages that feel like yours.</strong>
                  <div><i /><i /><i /></div>
                  <button>Start building</button>
                </div>
              )}
              {step === 2 && (
                <div className={s.deployPreview}>
                  <span>DEPLOYMENT READY</span>
                  <strong>next build</strong>
                  <p><Check size={14} /> Static pages generated</p>
                  <p><Check size={14} /> Blocks rendered natively</p>
                  <p><Check size={14} /> Ready for your host</p>
                </div>
              )}
            </div>
            <div className={s.floatingTag}>
              <Check size={13} /> {steps[step].result}
            </div>
          </div>
        </div>
      </motion.section>
      <motion.section className={s.darkSection} id="for-teams" {...sectionReveal}>
        <div className={s.darkInner}>
          <span className={s.sectionLabel}>
            03 / THE LYRIX FOUNDATION
          </span>
          <h2>
            Built for the work behind
            <br />
            <em>every great page.</em>
          </h2>
          <p className={s.darkIntro}>
            Lyrix connects visual editing, native rendering, and extensibility.
            <br />
            Each layer supports the same goal: a site your team truly owns.
          </p>
          <div className={s.benefits}>
            {[
              {
                Icon: MousePointer2,
                label: "01 — VISUAL EDITOR",
                title: "Compose with clarity.",
                text: "Give editors a focused canvas for arranging trusted blocks and refining content.",
                link: "/features/visual-editor",
                cta: "Explore the canvas",
                tone: "benefitBlue",
              },
              {
                Icon: Code2,
                label: "02 — RENDERER",
                title: "Keep code native.",
                text: "Render every page with your real React components inside the Next.js project you own.",
                link: "/features/renderer",
                cta: "Meet the renderer",
                tone: "benefitEmerald",
              },
              {
                Icon: Blocks,
                label: "03 — PLUGIN ENGINE",
                title: "Extend when needed.",
                text: "Add new capabilities as small, familiar JavaScript or TypeScript extensions—not a new platform.",
                link: "/features/plugin-engine",
                cta: "Explore plugins",
                tone: "benefitAmber",
              },
            ].map(({ Icon, label, title, text, link, cta, tone }) => (
              <article className={s[tone]} key={label}>
                <Icon />
                <span>{label}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href={link}>
                  {cta} <ArrowUpRight size={16} />
                </Link>
              </article>
            ))}
          </div>
          <div className={s.darkNote}>
            Visual on the surface. <span>Native all the way down.</span>
            <b aria-hidden="true">✳</b>
          </div>
        </div>
      </motion.section>
      <motion.section className={`${s.section} ${s.faq}`} {...sectionReveal}>
        <div>
          <span className={s.sectionLabel}>04 / THE ESSENTIALS</span>
          <h2>
            Everything you need to know,
            <br />
            <em>before your first page.</em>
          </h2>
          <Link className={s.inlineLink} href="/pricing">
            Explore plans and pricing <ArrowUpRight size={17} />
          </Link>
        </div>
        <div>
          {[
            [
              "What does Lyrix add to a Next.js project?",
              "Lyrix adds a visual way to compose pages and manage structured content while keeping the rendering inside your existing App Router application.",
            ],
            [
              "Will my team still own the code and content?",
              "Yes. Your blocks are React components in your project, and your pages remain structured data you control—not opaque content inside a hosted platform.",
            ],
            [
              "Who is Lyrix designed for?",
              "It is for teams that want developers to define the building blocks and editors to confidently compose and update pages from them.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={18} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </motion.section>
      <motion.section className={s.finalCta} {...sectionReveal}>
        <Image src="/images/lyrix-dusk.webp" alt="" fill sizes="100vw" />
        <div className={s.finalShade} />
        <div className={s.finalContent}>
          <span className={s.sectionLabel}>
            LESS IN YOUR WAY. MORE ON YOUR HORIZON.
          </span>
          <h2>
            Go on.
            <br />
            Make something <em>great.</em>
          </h2>
          <Button asChild>
            <Link href="/register">
              Start building with Lyrix <ArrowUpRight size={18} />
            </Link>
          </Button>
        </div>
      </motion.section>
      <Footer />
    </main>
  );
}
