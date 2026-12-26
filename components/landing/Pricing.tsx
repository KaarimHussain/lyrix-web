"use client";
import Link from "next/link";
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
          <span className="rounded-full bg-mint px-2 py-[3px] text-xs font-semibold text-leaf">Save $48</span>
        </button>
      </div>

      <div className="reveal-group mx-auto mt-10 grid max-w-[1160px] gap-5 lg:grid-cols-3">
        <Plan
          name="Self-hosted"
          price="Free"
          per="/ forever"
          note="Open source, MIT licensed."
          className="border border-line bg-cream"
          cta={<Btn href="https://github.com/KaarimHussain/lyrix-starter" tone="secondary" className="w-full">View on GitHub</Btn>}
          features={["Page editor, reusable blocks and native renderer", "Pages and blocks saved as files in your project", "Renderer code you can read and change", "Self-host anywhere with the starter template"]}
        />
        <Plan
          name="Cloud Free"
          price="$0"
          per="/ month"
          note="No card needed."
          className="border border-line bg-cream"
          cta={<Btn href="/register" tone="secondary" className="w-full">Start for free</Btn>}
          features={["One site", "Dashboard, visual editor and version history", "Theme editor, forms, SEO tools and image library", "Plugin Hub with reviewed plugins", "20 Lyrix AI credits a month, to try it out"]}
        />
        <Plan
          name="Cloud Pro"
          price={yearly ? "$15" : "$19"}
          per={yearly ? "/ month, billed yearly" : "/ month, billed monthly"}
          note={yearly ? "$180 charged once a year. Or $19 billed monthly." : "Or $180 a year, which is $15 a month."}
          className="bg-[#f1eee7]"
          cta={<Btn href="/register" className="w-full">Get Cloud Pro</Btn>}
          features={["Everything in Cloud Free", "More than one site", "Your own domain, like bakery.com, with HTTPS", "1,000 Lyrix AI credits a month, 50 times the free plan", "Cancel any time and keep Pro until the period ends", "14-day refund policy"]}
        />
      </div>

      <div className="reveal mx-auto mt-5 flex max-w-[1160px] flex-wrap items-baseline justify-between gap-x-8 gap-y-2 rounded-[22px] border border-line bg-cream px-8 py-6">
        <p className="text-[17px] font-semibold text-ink">Extra AI credits: 400 for $5</p>
        <p className="text-sm text-stone">A one-time purchase on any Cloud plan. Bought credits don&apos;t expire while your account is open.</p>
      </div>
      <p className="reveal mx-auto mt-6 max-w-[760px] text-center text-[13px] leading-[1.6] text-stone">
        Prices are in US dollars. Sales tax or VAT may be added at checkout. Paid plans renew automatically until you cancel. Payments are handled by
        Paddle, our Merchant of Record. See the <Link href="/terms-and-services" className="text-leaf underline underline-offset-4">Terms</Link>,{" "}
        <Link href="/refund-policy" className="text-leaf underline underline-offset-4">Refund policy</Link> and{" "}
        <Link href="/privacy-policy" className="text-leaf underline underline-offset-4">Privacy policy</Link>.
      </p>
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
