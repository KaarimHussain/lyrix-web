import { Accent, Btn } from "./ui";

export function ClosingCta() {
  return (
    <section className="px-10 pt-4 pb-[72px] max-sm:px-4">
      <div className="reveal relative overflow-hidden rounded-[34px] bg-[linear-gradient(#07100b,#0c1f16)] px-6 py-[105px] text-center font-geist max-sm:py-16">
        {/* ASCII field from the design, approximated with masked dot grids */}
        <div className="absolute inset-0 bg-[radial-gradient(#5fd99a_1.8px,transparent_2.2px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_30%_60%_at_8%_40%,#000_40%,transparent),radial-gradient(ellipse_25%_45%_at_92%_25%,#000_40%,transparent),radial-gradient(ellipse_25%_40%_at_30%_15%,#000_30%,transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(95,217,154,0.3)_1px,transparent_1.4px)] bg-[size:22px_22px] bg-[position:11px_11px] [mask-image:radial-gradient(ellipse_60%_80%_at_50%_100%,#000,transparent)]" />
        <div className="relative">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.375rem)] font-semibold leading-none tracking-[-0.04em] text-paper">
            Ready to build your <Accent className="text-[#5fd99a]"><span className="text-[1.13em]">next site?</span></Accent>
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] text-lg leading-[1.4] text-[#9fb5a9]">
            Start on Cloud in minutes, or scaffold your own project with one command.
          </p>
          <div className="mt-6">
            <Btn href="/register" tone="inverse" size="xl">Start for free</Btn>
          </div>
          <p className="mt-6 font-mono text-sm text-[#9fb5a9]"><span className="mr-2.5 text-[#5fd99a]">$</span>npx create-lyrix-app</p>
        </div>
      </div>
    </section>
  );
}
