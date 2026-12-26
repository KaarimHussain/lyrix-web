import { supportEmail } from "@/lib/site";
import { Btn } from "./ui";

// Not shown anywhere: bring it back once Team Sync and a real team plan exist.

const perks = ["Everything in Lyrix Cloud", "Advanced team setup and workspace guidance", "Priority support and implementation help", "A plan shaped around your organization"];

export function TeamsBand() {
  return (
    <section className="px-4 pb-24 font-geist">
      <div className="reveal mx-auto grid max-w-[820px] gap-8 rounded-[26px] bg-ink p-8 text-paper md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#5fd99a]">Cloud for Teams</p>
          <h2 className="mt-4 text-[30px] font-semibold leading-[1.05] tracking-[-0.02em]">A plan shaped around your organization.</h2>
          <p className="mt-3 max-w-[460px] text-sm leading-[1.55] text-[#b9b4aa]">
            Tailored onboarding, governance and support around a shared Lyrix Cloud workspace.
          </p>
          <ul className="mt-5 grid gap-x-6 gap-y-2.5 text-sm text-[#d9d4ca] sm:grid-cols-2">
            {perks.map((p) => (
              <li key={p} className="flex gap-3"><span className="text-[13px] font-bold text-[#5fd99a]">✓</span>{p}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <p className="text-[40px] font-semibold leading-none tracking-[-0.04em]">Custom</p>
          <Btn href={`mailto:${supportEmail}?subject=Lyrix%20Cloud%20for%20Teams`} tone="inverse">Talk to us</Btn>
        </div>
      </div>
    </section>
  );
}
