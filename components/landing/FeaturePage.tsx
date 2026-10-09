import Image from "next/image";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "./PageShell";
import { Btn } from "./ui";
import type { Tone } from "./ImageCard";

type Point = { Icon: ComponentType<{ className?: string }>; title: string; text: string };

// Same tones/images as the landing feature cards, so each page continues its card.
export const features = {
  "visual-editor": { name: "Visual Editor", image: "editor", tone: { bg: "#02030f", rgb: "2,3,15", label: "#7c93ff", body: "#c8d0f0" } },
  "lyrix-ai": { name: "Lyrix AI", image: "", tone: { bg: "#0d0a12", rgb: "13,10,18", label: "#c084fc", body: "#a9a3b5" } },
  renderer: { name: "Renderer", image: "rendering", tone: { bg: "#031109", rgb: "3,17,9", label: "#5fd99a", body: "#d2e2d8" } },
  "plugin-engine": { name: "Plugin Engine", image: "plugins", tone: { bg: "#120600", rgb: "18,6,0", label: "#ff9a4d", body: "#e6cfbf" } },
  "team-sync": { name: "Team Sync", image: "team", tone: { bg: "#070707", rgb: "7,7,7", label: "#cfcfcf", body: "#cfcfcf" } },
  studio: { name: "Studio", image: "studio", tone: { bg: "#120004", rgb: "18,0,4", label: "#ff6b80", body: "#ebc9cf" } },
} satisfies Record<string, { name: string; image: string; tone: Tone }>;

export type FeatureSlug = keyof typeof features;

export function FeaturePage({ slug, eyebrow, title, text, soon, cloudOnly, primary, points, children }: {
  slug: FeatureSlug;
  eyebrow: string;
  title: string;
  text: string;
  soon?: boolean;
  cloudOnly?: boolean;
  primary: { label: string; href: string };
  points: Point[];
  children?: ReactNode;
}) {
  const { name, image, tone } = features[slug];
  const shade = (a: number) => `rgba(${tone.rgb},${a})`;
  return (
    <PageShell>
      <section className="px-4 pt-[120px] font-geist max-sm:pt-24">
        <div className="relative mx-auto flex min-h-[600px] max-w-[1360px] items-center overflow-hidden rounded-[34px] px-16 py-20 max-md:min-h-[520px] max-md:items-end max-md:px-7 max-md:py-10" style={{ background: tone.bg }}>
          {image ? (
            <Image src={`/images/landing/${image}.webp`} alt="" fill priority sizes="1360px" className="object-cover object-right" />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_40%,#8200db_0%,#2a0650_45%,transparent_75%)]" />
          )}
          <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${shade(0.95)} 25%, ${shade(0.7)} 55%, transparent 85%)` }} />
          <div className="rise relative max-w-[680px]">
            <p className="flex items-center gap-2.5 font-mono text-[13px] font-semibold uppercase tracking-[0.14em]" style={{ color: tone.label }}>
              <span className="size-2.5 rounded-[2px]" style={{ background: tone.label }} />
              {name}
              {soon && <span className="rounded-full bg-white/14 px-[9px] py-1 font-geist text-xs font-medium normal-case tracking-normal text-paper">Coming soon</span>}
              {cloudOnly && <span className="rounded-full bg-paper px-[9px] py-1 font-geist text-xs font-semibold normal-case tracking-normal text-ink">Lyrix Cloud only</span>}
            </p>
            <h1 className="mt-5 whitespace-pre-line text-[clamp(2.75rem,5.4vw,4.75rem)] font-semibold leading-[1] tracking-[-0.045em] text-paper">
              {title}
            </h1>
            <p className="mt-6 text-lg leading-[1.55]" style={{ color: tone.body }}>{text}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Btn href={primary.href} tone="inverse" size="lg">{primary.label}</Btn>
              <Link href="/docs" className="inline-flex h-[45px] items-center gap-1.5 px-2 text-[15px] font-semibold text-paper/85 transition-colors hover:text-paper">
                Read the docs <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <p className="mt-10 font-mono text-xs uppercase tracking-[0.14em]" style={{ color: tone.body }}>{eyebrow}</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-24 font-geist">
        <div className="reveal-group mx-auto grid max-w-[1160px] gap-5 md:grid-cols-3">
          {points.map(({ Icon, title, text }) => (
            <div key={title} className="rounded-[22px] bg-[#f5f1ea] p-7">
              <span className="grid size-11 place-items-center rounded-[11px]" style={{ background: tone.bg, color: tone.label }}>
                <Icon className="size-5" />
              </span>
              <h2 className="mt-6 text-[21px] font-semibold leading-[1.15] tracking-[-0.015em] text-ink">{title}</h2>
              <p className="mt-3 text-[15px] leading-[1.55] text-stone">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {children}

      <section className="px-4 pb-24 font-geist">
        <div className="mx-auto max-w-[1160px]">
          <p className="reveal font-mono text-xs font-semibold uppercase tracking-[0.14em] text-stone">More of the toolkit</p>
          <div className="reveal-group mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {(Object.keys(features) as FeatureSlug[]).filter((s) => s !== slug).map((s) => (
              <Link key={s} href={`/features/${s}`} className="group flex items-center justify-between gap-3 rounded-[16px] border border-line bg-cream px-5 py-4 text-[15px] font-medium text-ink transition-colors hover:border-ink/30">
                <span className="flex items-center gap-2.5">
                  <span className="size-2.5 rounded-[2px]" style={{ background: features[s].tone.bg === "#070707" ? "#5e5b55" : features[s].tone.label }} />
                  {features[s].name}
                </span>
                <ArrowUpRight className="size-4 text-stone transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
