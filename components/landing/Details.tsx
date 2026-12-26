import { Code2, FileText, Globe, Grip, Lock, Terminal } from "lucide-react";
import { Accent } from "./ui";

const details = [
  { Icon: Grip, bg: "#dce6f7", fg: "#3b7bc4", title: "Ready-made widgets", text: "Headings, heroes, tabs, accordions, testimonials and more, ready to drop in." },
  { Icon: FileText, bg: "#e6ddf5", fg: "#7a5bb5", title: "Pages in your repo", text: "Every page is a JSON file next to your code, easy to review in git." },
  { Icon: Lock, bg: "#f5dde6", fg: "#c2517a", title: "Secure admin login", text: "Sign in with your project ID and password. Sessions are signed and expire." },
  { Icon: Terminal, bg: "#f5e2d6", fg: "#c26a2e", title: "One-command setup", text: "Run npx create-lyrix-app and have a working editor in minutes." },
  { Icon: Globe, bg: "#ddefe3", fg: "#2f8f5a", title: "Deploy anywhere", text: "Runs like any Next.js app, on whichever host you already use." },
  { Icon: Code2, bg: "#d3edea", fg: "#1f8a82", title: "Open source", text: "MIT licensed. Read the code, fork it, make it your own." },
];

export function Details() {
  return (
    <section className="px-4 py-28 font-geist max-sm:py-16">
      <h2 className="reveal text-center text-[clamp(2.25rem,4.6vw,3.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
        Small details, <Accent><span className="text-[1.13em]">done right.</span></Accent>
      </h2>
      <p className="reveal mx-auto mt-[18px] max-w-[560px] text-center text-[19px] leading-[1.4] text-stone">What you get when you self-host the open-source version.</p>
      <div className="reveal-group mx-auto mt-[72px] grid max-w-[1160px] gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {details.map(({ Icon, bg, fg, title, text }) => (
          <div key={title} className="max-w-[330px]">
            <span className="grid size-11 place-items-center rounded-[11px]" style={{ background: bg, color: fg }}>
              <Icon size={20} strokeWidth={2} />
            </span>
            <h3 className="mt-3.5 text-[19px] font-semibold leading-[1.1] tracking-[-0.01em] text-ink">{title}</h3>
            <p className="mt-3.5 text-[15px] leading-[1.5] text-stone">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
