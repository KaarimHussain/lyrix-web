import { Blocks, FileText, History, Image as ImageIcon, Inbox, Palette, Puzzle, SearchCheck, Sparkles } from "lucide-react";
import { Accent, Pill } from "./ui";

// Only what works in lyrix-cloud today. Update this list when the app changes.
const items = [
  { Icon: FileText, title: "Sites and hosting", text: "Publish your site at its own address, like your-site.uselyrix.com, with HTTPS included. Pro runs several sites from one dashboard." },
  { Icon: Blocks, title: "Visual editor", text: "Drag and drop 32 widgets, from heroes and navbars to galleries and pricing tables, with desktop, tablet and mobile views." },
  { Icon: History, title: "Drafts and history", text: "Edits stay in a draft until you publish. Look back through earlier versions and restore one." },
  { Icon: Palette, title: "Theme editor", text: "Set colors, fonts, spacing and button styles once for the whole site." },
  { Icon: Inbox, title: "Forms", text: "Add a form to any page. Messages arrive in your dashboard and by email." },
  { Icon: SearchCheck, title: "SEO tools", text: "Score each page, fix titles and descriptions, and preview it in Google and social posts." },
  { Icon: ImageIcon, title: "Image library", text: "Upload images once and reuse them. Lyrix makes smaller copies so pages load faster." },
  { Icon: Sparkles, title: "Lyrix AI", text: "Ask for a page, section or rewrite and review the result as a draft. Uses monthly credits." },
  { Icon: Puzzle, title: "Plugin Hub", text: "Add approved plugins to a site, or publish your own from one TypeScript file." },
];

export function CloudFeatures() {
  return (
    <section className="px-4 py-24 font-geist max-sm:py-16">
      <header className="reveal mx-auto max-w-[680px] text-center">
        <Pill>Inside Lyrix Cloud</Pill>
        <h2 className="mt-[18px] text-[clamp(2.25rem,4.6vw,3.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
          Everything you <Accent><span className="text-[1.13em]">get.</span></Accent>
        </h2>
        <p className="mt-[18px] text-[19px] leading-[1.4] text-stone">
          Every feature below is in both Cloud plans. Pro adds more sites, your own domain and more Lyrix AI credits.
        </p>
      </header>
      <ul className="reveal-group mx-auto mt-14 grid max-w-[1160px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ Icon, title, text }) => (
          <li key={title} className="rounded-[22px] bg-[#f5f1ea] p-7">
            <span className="grid size-11 place-items-center rounded-[11px] bg-mint text-leaf"><Icon className="size-5" /></span>
            <h3 className="mt-5 text-[19px] font-semibold leading-[1.15] text-ink">{title}</h3>
            <p className="mt-3 text-[15px] leading-[1.5] text-stone">{text}</p>
          </li>
        ))}
      </ul>
      <p className="reveal mx-auto mt-8 max-w-[680px] text-center text-sm leading-[1.55] text-stone">
        Coming soon and not included yet: Team Sync.
      </p>
    </section>
  );
}
