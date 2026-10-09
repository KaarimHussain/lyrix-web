import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/** Status panel for feature pages that describe something not shipped yet. */
export function InDevelopment({ name, color }: { name: string; color: string }) {
  return (
    <section className="px-4 pb-28 font-geist">
      <div className="reveal mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-8 rounded-[34px] bg-[#f5f1ea] p-12 max-md:p-7 md:flex-row md:items-center">
        <div className="max-w-[560px]">
          <p className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color }}>
            <span className="size-2 animate-pulse rounded-full" style={{ background: color }} />
            In development
          </p>
          <h2 className="mt-4 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            We&apos;ll announce {name} in the changelog the day it ships.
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
  );
}
