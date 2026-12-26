import { Accent, Btn } from "./ui";

export function Hero() {
  return (
    <section className="rise px-4 pt-[168px] pb-[88px] text-center max-sm:pt-32">
      <p className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-stone">
        <span className="size-[7px] rounded-full bg-leaf" />
        Open source&nbsp;&nbsp;·&nbsp;&nbsp;Next.js App Router
      </p>
      <h1 className="mt-7 font-geist text-[clamp(3rem,7vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.06em] text-ink">
        A CMS and Builder
        <br />
        for <Accent><span className="text-[1.18em] leading-[0.9]">Next.js.</span></Accent>
      </h1>
      <p className="mx-auto mt-7 max-w-[620px] text-xl leading-[1.4] text-stone">
        Meet Lyrix, a visual page builder and CMS for Next.js with built-in AI. Start free on Lyrix Cloud, or self-host the open-source version.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-4">
        <Btn href="/register" size="lg">Start building</Btn>
        <Btn href="/docs" size="lg" tone="secondary">Read the docs</Btn>
      </div>
      <p className="mt-7 font-mono text-[13px] text-stone">
        <span className="mr-2.5 text-leaf">$</span>npx create-lyrix-app
      </p>
    </section>
  );
}
