import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cloud, KeyRound, Sparkles } from "lucide-react";
import { Accent } from "../ui";

// Lyrix AI is in development. Everything here is framed as the plan, sourced from the
// landing page, pricing, roadmap and FAQ copy. Keep it labelled until it ships.
const violet = "#8200db";
const lilac = "#c084fc";

const plan = [
  { block: "Hero", note: "From your Hero widget" },
  { block: "Feature grid", note: "Three features from your brief" },
  { block: "Testimonial", note: "Placeholder quote to replace" },
  { block: "Pricing", note: "Your saved Pricing block" },
  { block: "CTA", note: "Matches your button style" },
];

function Heading({ kicker, title, accent, text, dark }: { kicker: string; title: string; accent: string; text?: string; dark?: boolean }) {
  return (
    <header className="reveal max-w-[640px]">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: dark ? lilac : violet }}>{kicker}</p>
      <h2 className={`mt-4 text-[clamp(2.25rem,4.2vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] ${dark ? "text-paper" : "text-ink"}`}>
        {title} <Accent className={dark ? "text-[#c084fc]" : "text-[#8200db]"}><span className="text-[1.13em]">{accent}</span></Accent>
      </h2>
      {text && <p className={`mt-4 text-lg leading-[1.5] ${dark ? "text-[#a9a3b5]" : "text-stone"}`}>{text}</p>}
    </header>
  );
}

/** Concept mock of the planned flow: a prompt in, a page assembled from your own blocks out. */
function ConceptMock() {
  return (
    <div aria-hidden className="reveal mt-12 grid gap-4 lg:grid-cols-[minmax(0,5fr)_auto_minmax(0,7fr)] lg:items-center">
      <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-6">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a9a3b5]">
          <Sparkles className="size-3.5" style={{ color: lilac }} /> Prompt
        </p>
        <p className="mt-4 text-lg leading-[1.5] text-paper">
          A launch page for our scheduling app. Lead with the free trial, show three features, add our pricing and a closing CTA.
          <span className="ml-0.5 inline-block h-5 w-0.5 translate-y-1 animate-pulse" style={{ background: lilac }} />
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-xs text-[#a9a3b5]">Uses your registered blocks</span>
          <span className="rounded-md px-3 py-1.5 text-xs font-semibold text-white" style={{ background: violet }}>Generate</span>
        </div>
      </div>
      <ArrowRight className="mx-auto size-6 rotate-90 lg:rotate-0" style={{ color: lilac }} />
      <div className="rounded-[22px] bg-white p-5">
        <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
          Draft page · open in editor
          <span className="rounded-full bg-[#f3e8ff] px-2 py-0.5 normal-case tracking-normal" style={{ color: violet }}>Concept</span>
        </p>
        <ol className="mt-4 space-y-2">
          {plan.map(({ block, note }, i) => (
            <li key={block} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3">
              <span className="font-mono text-xs text-stone">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[15px] font-medium text-ink">{block}</span>
              <span className="ml-auto truncate text-xs text-stone">{note}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function LyrixAIDetails() {
  return (
    <>
      <section className="bg-[linear-gradient(#0d0a12,#2a0650)] px-4 py-28 font-geist">
        <div className="mx-auto max-w-[1160px]">
          <Heading
            dark
            kicker="How it's planned to work"
            title="A starting point,"
            accent="from your own blocks."
            text="Describe the page you want. Lyrix AI drafts it from the widgets and blocks already registered in your project, so the result looks like your site, not a template. Then you finish it in the visual editor."
          />
          <ConceptMock />
          <p className="reveal mt-6 text-sm text-[#a9a3b5]">Illustration of the planned experience. Details may change before release.</p>
        </div>
      </section>

      <section className="px-4 py-28 font-geist">
        <div className="mx-auto max-w-[1160px]">
          <Heading
            kicker="Your model, your keys"
            title="Bring your own,"
            accent="or let us run it."
            text="Lyrix AI is designed to work the same way you run the rest of Lyrix."
          />
          <div className="reveal-group mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-[26px] border border-line bg-cream p-8">
              <span className="grid size-11 place-items-center rounded-[11px] bg-[#f3e8ff]" style={{ color: violet }}><KeyRound className="size-5" /></span>
              <h3 className="mt-6 text-[26px] font-semibold tracking-[-0.02em] text-ink">Self-hosted</h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-stone">
                Connect a local or custom model, or an API key from the provider you choose. Your credentials and usage stay under your control.
              </p>
            </div>
            <div className="rounded-[26px] bg-[#f3e8ff] p-8">
              <span className="grid size-11 place-items-center rounded-[11px] text-white" style={{ background: violet }}><Cloud className="size-5" /></span>
              <h3 className="mt-6 text-[26px] font-semibold tracking-[-0.02em] text-ink">Lyrix Cloud</h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-stone">
                Managed Lyrix AI is included with Cloud, so your team can use it without setting up a model or managing keys.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 font-geist">
        <div className="reveal mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-8 rounded-[34px] bg-[#f5f1ea] p-12 max-md:p-7 md:flex-row md:items-center">
          <div className="max-w-[560px]">
            <p className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: violet }}>
              <span className="size-2 animate-pulse rounded-full" style={{ background: violet }} />
              In development
            </p>
            <h2 className="mt-4 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
              We&apos;ll announce Lyrix AI in the changelog the day it ships.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/roadmap" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper">
              See the roadmap <ArrowUpRight className="size-4" />
            </Link>
            <Link href="/changelog" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-5 py-3 text-sm font-semibold text-ink">
              Read the changelog <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
