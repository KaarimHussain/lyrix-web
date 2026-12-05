"use client";
import { useState } from "react";
import { Accent, Btn } from "./ui";

export function Pricing({ heading = true }: { heading?: boolean }) {
  const [yearly, setYearly] = useState(true);
  return (
    <section id="pricing" className={`px-4 font-geist ${heading ? "py-28 max-sm:py-16" : "pb-20"}`}>
      {heading && <h2 className="reveal text-center text-[clamp(2.25rem,4.6vw,3.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
        Simple <Accent><span className="text-[1.13em]">pricing.</span></Accent>
      </h2>}
      <div role="group" aria-label="Billing period" className={`reveal mx-auto flex w-fit items-center rounded-full bg-[#f1eee7] p-1 text-sm ${heading ? "mt-10" : ""}`}>
        <button aria-pressed={!yearly} onClick={() => setYearly(false)} className={`rounded-full px-[22px] py-[9px] ${yearly ? "font-medium text-stone" : "bg-white font-semibold text-ink"}`}>Monthly</button>
        <button aria-pressed={yearly} onClick={() => setYearly(true)} className={`flex items-center gap-2 rounded-full px-[22px] py-[9px] ${yearly ? "bg-white font-semibold text-ink" : "font-medium text-stone"}`}>
          Yearly
          <span className="rounded-full bg-mint px-2 py-[3px] text-xs font-semibold text-leaf">2 months free</span>
        </button>
      </div>

      <div className="reveal-group mx-auto mt-10 grid max-w-[820px] gap-5 md:grid-cols-2">
        <Plan
          name="Self-hosted"
          price="Free"
          per="/ forever"
          note="Open source, MIT licensed."
          className="border border-line bg-cream"
          cta={<Btn href="https://github.com/KaarimHussain/lyrix-starter" tone="secondary" className="w-full">View on GitHub</Btn>}
          features={["Visual editor, block registry and native renderer", "Local content storage (.lyrix.db)", "Admin login and page editor at /lx-admin", "Self-host anywhere with the starter template"]}
        />
        <Plan
          name="Cloud"
          price={yearly ? "$10" : "$12"}
          per={yearly ? "/ month, billed yearly" : "/ month, billed monthly"}
          note={yearly ? "Or $12 / month, billed monthly." : "Or $10 / month, billed yearly."}
          className="bg-[#f1eee7]"
          cta={<Btn href="/register" className="w-full">Start with Cloud</Btn>}
          features={["Visual page and block editor with version history", "Lyrix AI with 1,000 credits a month (extra: 400 for $5)", "Plugin Hub with reviewed plugins", "Theme editor, forms and media uploads"]}
        />
      </div>
    </section>
  );
}

const DIGITS = "0123456789";

/** Each digit is a 0-9 column that slides to its value, like an odometer. Other characters stay still. */
function RollingPrice({ price }: { price: string }) {
  return (
    <>
      <span className="sr-only">{price}</span>
      <span aria-hidden="true" className="inline-flex items-start tabular-nums">
        {[...price].map((char, index) =>
          DIGITS.includes(char) ? (
            <span key={index} className="overflow-hidden" style={{ height: "1em" }}>
              <span
                className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{ transform: `translateY(-${Number(char)}em)` }}
              >
                {[...DIGITS].map((digit) => <span key={digit} className="block" style={{ height: "1em" }}>{digit}</span>)}
              </span>
            </span>
          ) : (
            <span key={index}>{char}</span>
          ),
        )}
      </span>
    </>
  );
}

function Plan({ name, price, per, note, className, cta, features }: { name: string; price: string; per: string; note: string; className: string; cta: React.ReactNode; features: string[] }) {
  return (
    <div className={`${className} rounded-[26px] p-8`}>
      <h3 className="text-[30px] font-semibold leading-none tracking-[-0.02em] text-ink">{name}</h3>
      <p className="mt-[22px] flex items-baseline gap-2.5">
        <span className="text-[54px] font-semibold leading-none tracking-[-0.04em] text-ink"><RollingPrice price={price} /></span>
        <span className="text-sm text-stone">{per}</span>
      </p>
      <p className="mt-2 text-[13px] text-stone">{note}</p>
      <div className="mt-[22px]">{cta}</div>
      <ul className="mt-[22px] space-y-3.5 text-sm text-[#4b4943]">
        {features.map((f) => (
          <li key={f} className="flex gap-3"><span className="text-[13px] font-bold text-leaf">✓</span>{f}</li>
        ))}
      </ul>
    </div>
  );
}
