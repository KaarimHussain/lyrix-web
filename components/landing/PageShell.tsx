import type { ReactNode } from "react";
import { ClosingCta } from "./ClosingCta";
import { Footer } from "./Footer";
import { Reveals } from "./Reveals";

// Shared frame for marketing pages: landing scale, CTA, footer, scroll reveals.
export function PageShell({ children, cta = true }: { children: ReactNode; cta?: boolean }) {
  return (
    <main className="bg-paper text-ink [zoom:0.85]">
      {children}
      {cta && <ClosingCta />}
      <Footer />
      <Reveals />
    </main>
  );
}

export function PageHero({ eyebrow, title, accent, text }: { eyebrow: string; title: string; accent: string; text: string }) {
  return (
    <section className="rise px-4 pt-[168px] pb-16 text-center font-geist max-sm:pt-32">
      <p className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-stone">
        <span className="size-[7px] rounded-full bg-leaf" />
        {eyebrow}
      </p>
      <h1 className="mt-7 text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink">
        {title} <em className="font-serif text-[1.15em] font-normal italic tracking-[-0.01em] text-leaf">{accent}</em>
      </h1>
      <p className="mx-auto mt-7 max-w-[620px] text-xl leading-[1.4] text-stone">{text}</p>
    </section>
  );
}
