"use client";
import { useState } from "react";
import { Accent, Pill } from "./ui";

// ponytail: placeholder slides until real customer sites exist; add entries here and dots follow
const slides = ["Agency portfolio", "Product landing", "Docs site"];

export function Showcase() {
  const [active, setActive] = useState(1);
  const go = (step: number) => setActive((active + step + slides.length) % slides.length);
  const at = (offset: number) => (active + offset + slides.length) % slides.length;

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(#07100b,#0d1d15)] py-[104px] font-geist max-sm:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="absolute top-[260px] left-1/2 h-[760px] w-[1100px] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,134,81,0.28),transparent)]" />
      <header className="reveal relative mx-auto max-w-[830px] px-4 text-center">
        <Pill className="bg-[#1b3a2b] text-[#5fd99a]">Showcase</Pill>
        <h2 className="mt-[18px] text-[clamp(2.5rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] text-paper">
          See what people are <Accent className="text-[#5fd99a]"><span className="text-[1.13em]">building.</span></Accent>
        </h2>
        <p className="mt-[18px] text-[19px] leading-[1.4] text-[#8fa79a]">Sites from developers and agencies, built with Lyrix.</p>
      </header>

      <div className="reveal relative mx-auto mt-[78px] grid h-[556px] max-w-[2020px] grid-cols-[500px_800px_500px] items-end justify-center gap-2.5 max-lg:h-auto max-lg:grid-cols-1 max-lg:px-4">
        <Side label={slides[at(-1)]} onClick={() => go(-1)} align="justify-end pr-[85px]" />
        <div>
          <Label text={slides[active]} active />
          <Browser className="mt-5 h-[520px] rounded-[22px] shadow-[0_30px_70px_rgba(0,0,0,0.6)] max-lg:h-auto max-lg:aspect-[800/520]" />
        </div>
        <Side label={slides[at(1)]} onClick={() => go(1)} align="justify-start pl-[113px]" />
      </div>

      <div className="relative mt-10 flex items-center justify-center gap-[18px]">
        <Arrow label="Previous site" onClick={() => go(-1)}>←</Arrow>
        <div className="flex gap-2">
          {slides.map((s, i) => (
            <button key={s} aria-label={`Show ${s}`} onClick={() => setActive(i)} className={`h-2 rounded-full transition-all ${i === active ? "w-7 bg-[#5fd99a]" : "w-2 bg-white/25"}`} />
          ))}
        </div>
        <Arrow label="Next site" onClick={() => go(1)}>→</Arrow>
      </div>
    </section>
  );
}

function Side({ label, onClick, align }: { label: string; onClick: () => void; align: string }) {
  return (
    <button onClick={onClick} aria-label={`Show ${label}`} className="mb-[70px] text-left max-lg:hidden">
      <Label text={label} align={align} />
      <Browser className="mt-[54px] h-[380px] rounded-[18px] opacity-55" />
    </button>
  );
}

function Label({ text, active, align = "justify-center" }: { text: string; active?: boolean; align?: string }) {
  return (
    <p className={`${align} flex items-center gap-2 text-base font-medium ${active ? "text-paper" : "text-[#6f887a]"}`}>
      <span className={`size-[7px] rounded-full ${active ? "bg-[#5fd99a]" : "bg-[#4f6a5c]"}`} />
      {text}
    </p>
  );
}

function Browser({ className }: { className: string }) {
  return (
    <div className={`${className} overflow-hidden bg-white`}>
      <div className="flex h-10 items-center gap-[7px] bg-[#f1eee7] px-4">
        <span className="size-2.5 rounded-full bg-[#e5857a]" />
        <span className="size-2.5 rounded-full bg-[#e8c06a]" />
        <span className="size-2.5 rounded-full bg-[#7cc48e]" />
        <span className="ml-[7px] rounded-full bg-white px-4 py-[5px] font-mono text-xs text-[#6a665f]">yoursite.com</span>
      </div>
    </div>
  );
}

function Arrow({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
  return (
    <button aria-label={label} onClick={onClick} className="grid size-[42px] place-items-center rounded-full border border-white text-paper transition-colors hover:bg-white/10">
      {children}
    </button>
  );
}
