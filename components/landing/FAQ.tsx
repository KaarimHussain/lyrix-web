import { Accent } from "./ui";

// ponytail: only the last answer comes from the design; the rest are drafted from page copy, review before launch
const faqs = [
  ["What is Lyrix?", "An open-source CMS and visual page builder for Next.js. You build pages visually from widgets and reusable blocks, and Lyrix renders them as real React."],
  ["Do I need to know how to code?", "Editors and clients can build pages visually without code. On Lyrix Cloud there is nothing to set up. A self-hosted project needs a developer to install it."],
  ["What is included in the open-source version?", "A page editor, reusable blocks and the native renderer, with your content saved as files in your project. It is free and MIT licensed. Lyrix AI and plugins run on Lyrix Cloud today and come to self-hosted projects later."],
  ["What does Lyrix Cloud add?", "A dashboard for all your sites, a visual page and block editor with drafts, publishing and version history, a theme editor, forms, Lyrix AI that builds and edits pages, and reviewed plugins from the Plugin Hub."],
  ["How much does Lyrix Cloud cost?", "Cloud Free costs nothing and includes one site and every Cloud feature except your own domain, with 20 Lyrix AI credits a month. Cloud Pro is $19 a month, or $180 a year, and adds more sites, your own domain and 1,000 credits a month. Extra credits are $5 for 400."],
  ["How do AI credits work?", "Each Lyrix AI request uses credits, and bigger jobs use more. Monthly credits refill each month and don't carry over. Credits you buy don't expire while your account is open."],
  ["Can I cancel or get a refund?", "Yes. Cancel any time from Settings and keep Pro until the end of the period you paid for. You can ask for a full refund within 14 days of a subscription payment. Paddle handles payments, and the Refund Policy has the details."],
  ["Does Lyrix Cloud host my public website?", "Yes. Turn on Published and your site opens for everyone at its own address, like your-site.uselyrix.com, with HTTPS included. With Pro you can also connect a domain you already own. The self-hosted version runs anywhere Next.js does."],
  ["Can I use my own AI provider?", "Not yet. Lyrix Cloud includes managed Lyrix AI with monthly credits, so there is no model or key to set up. Bringing your own model to self-hosted projects is planned."],
  ["Can I start open source and move to Cloud later?", "Yes. Both use the same page format, so what you build self-hosted fits Lyrix Cloud. Moving a project over is not automated yet."],
  ["How is Lyrix different from Sanity or Payload?", "Lyrix is a visual page builder first: you design the page itself, not only its content fields. Self-hosted pages are JSON files in your repo, rendered on the server as real React, so there is no separate content backend to run."],
  ["Is Lyrix AI available yet?", "Yes, on Lyrix Cloud. Describe a page and it builds it from your site's widgets, blocks and theme, or use Ask AI to rewrite any element. Self-hosted support comes later."],
  ["Are plugins safe to install?", "Every plugin upload is scanned for unsafe code and reviewed by AI, and the Lyrix team approves each version before it can run on Lyrix Cloud. On Cloud, plugins run in an isolated sandbox with no access to your data."],
];

export function FAQ() {
  return (
    <section id="faq" className="px-4 py-[104px] font-geist max-sm:py-16">
      <h2 className="reveal text-center text-[clamp(2.25rem,4.6vw,3.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
        Common <Accent><span className="text-[1.13em]">questions.</span></Accent>
      </h2>
      <div className="reveal-group mx-auto mt-12 max-w-[680px] space-y-3">
        {faqs.map(([q, a]) => (
          <details key={q} className="group rounded-2xl bg-[#f5f1ea] px-6 py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium leading-[1.2] text-ink [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden className="text-[22px] leading-none font-normal text-[#6a665f] transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-[1.55] text-stone">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
