import { Accent, Pill } from "./ui";

export function LyrixAI() {
  return (
    <section className="bg-[linear-gradient(#0d0a12,#2a0650)] px-4 pt-28 pb-28 font-geist max-sm:py-16">
      <header className="reveal mx-auto max-w-[620px] text-center">
        <Pill className="bg-[#8200db] text-white">Lyrix AI&nbsp;&nbsp;·&nbsp;&nbsp;Coming soon</Pill>
        <h2 className="mt-[18px] text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-paper">
          Describe it. <Accent className="text-[#a23cf2]"><span className="text-[1.13em]">Build it.</span></Accent>
        </h2>
        <p className="mt-[18px] text-[19px] leading-[1.4] text-[#a9a3b5]">
          Tell Lyrix AI what you want and get a starting point built from your own blocks.
        </p>
      </header>
      {/* ponytail: empty mockup per design ("add screenshot here") */}
      <div className="reveal mx-auto mt-14 aspect-[1000/520] max-w-[1000px] rounded-3xl border border-[#8200db] bg-white" />
    </section>
  );
}
