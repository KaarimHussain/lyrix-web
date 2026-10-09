import Link from "next/link";
import { ArrowUpRight, Blocks, Command, FileCode2, Folder, PanelRight, Sparkles, Wand2 } from "lucide-react";
import { Accent } from "../ui";
import { InDevelopment } from "./InDevelopment";

// The Plugin Engine is in development. The plugin shape ({ name, setup(api) }), the plugins folder and
// the list of extension points come from the project's plan; the setup() calls are an illustrative sketch.
const orange = "#c2410c";
const amber = "#ff9a4d";

const pluginCode = `// lyrix/plugins/reading-time.ts
import type { LyrixPlugin } from "lyrix";

export const readingTime: LyrixPlugin = {
  name: "reading-time",
  setup(api) {
    // Add a block editors can drop onto any page
    api.registerBlock(ReadingTimeBlock);

    // Add a command to the editor
    api.registerCommand({
      id: "reading-time.refresh",
      label: "Recalculate reading time",
      run: (page) => page.update(estimate(page)),
    });
  },
};`;

const extensionPoints = [
  { Icon: Blocks, title: "Blocks", text: "Ship new widgets your content team can drag onto any page." },
  { Icon: Command, title: "Commands", text: "Add actions to the editor, from tidy-ups to one-click imports." },
  { Icon: PanelRight, title: "Editor panels", text: "Give editors custom fields and controls, like a color picker or a map selector." },
  { Icon: Sparkles, title: "AI tools", text: "Plug your own prompts and models into Lyrix AI." },
  { Icon: Wand2, title: "Render transforms", text: "Adjust how page data turns into HTML before it reaches the browser." },
];

const tree: [number, string, "dir" | "file", string?][] = [
  [0, "lyrix/", "dir"],
  [1, "plugins/", "dir"],
  [2, "example-plugin.ts", "file", "Starts with the template"],
  [2, "reading-time.ts", "file", "Your plugin"],
  [1, "blocks.ts", "file", "Block registry"],
];

function Heading({ kicker, title, accent, text, dark }: { kicker: string; title: string; accent: string; text?: string; dark?: boolean }) {
  return (
    <header className="reveal max-w-[640px]">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: dark ? amber : orange }}>{kicker}</p>
      <h2 className={`mt-4 text-[clamp(2.25rem,4.2vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] ${dark ? "text-paper" : "text-ink"}`}>
        {title} <Accent className={dark ? "text-[#ff9a4d]" : "text-[#c2410c]"}><span className="text-[1.13em]">{accent}</span></Accent>
      </h2>
      {text && <p className={`mt-4 text-lg leading-[1.5] ${dark ? "text-[#e6cfbf]" : "text-stone"}`}>{text}</p>}
    </header>
  );
}

export function PluginEngineDetails() {
  return (
    <>
      <section className="bg-[#120600] px-4 py-28 font-geist">
        <div className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <Heading
              dark
              kicker="The plugin shape"
              title="A plugin is"
              accent="just a function."
              text="Give it a name and a setup function. Inside setup, register whatever you want to add. No manifest format, no proprietary DSL, just TypeScript you can test and version like the rest of your code."
            />
            <p className="reveal mt-6 text-sm text-[#b8a597]">Sketch of the planned API. Names may change before release.</p>
          </div>
          <figure className="reveal overflow-hidden rounded-[20px] border border-white/10 bg-black/40">
            <figcaption className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-xs text-[#b8a597]">
              reading-time.ts
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-[#ff9a4d]">Planned API</span>
            </figcaption>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] text-[#f3dccb]"><code>{pluginCode}</code></pre>
          </figure>
        </div>
      </section>

      <section className="px-4 py-28 font-geist">
        <div className="mx-auto max-w-[1160px]">
          <Heading
            kicker="Extension points"
            title="Five ways to"
            accent="extend Lyrix."
            text="Everything a plugin can register, from what editors see to what visitors get."
          />
          <div className="reveal-group mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {extensionPoints.map(({ Icon, title, text }) => (
              <div key={title} className="rounded-[22px] bg-[#f5f1ea] p-6">
                <span className="grid size-10 place-items-center rounded-[10px] bg-[#f5e2d6]" style={{ color: orange }}>
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-stone">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 font-geist">
        <div className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
          <Heading
            kicker="Where plugins live"
            title="In your repo,"
            accent="next to your blocks."
            text="Plugins sit in a plugins folder inside your project, so they're reviewed in pull requests and deployed with everything else. The starter template will ship with an example to copy."
          />
          <div className="reveal rounded-[20px] border border-line bg-cream p-6 font-mono text-[13px]">
            {tree.map(([depth, name, kind, note], i) => {
              const Icon = kind === "dir" ? Folder : FileCode2;
              return (
                <p key={i} className="flex items-center gap-2.5 py-1.5" style={{ paddingLeft: depth * 22 }}>
                  <Icon className="size-4 shrink-0" style={{ color: name === "reading-time.ts" ? orange : "#5e5b55" }} />
                  <span className="text-ink">{name}</span>
                  {note && <span className="ml-auto truncate pl-3 font-geist text-xs text-stone">{note}</span>}
                </p>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 font-geist">
        <Link href="/plugins" className="reveal group mx-auto flex max-w-[1160px] items-center justify-between gap-6 rounded-[26px] border border-line bg-cream p-8 transition-colors hover:border-ink/30">
          <span>
            <span className="block font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: orange }}>The ecosystem</span>
            <span className="mt-3 block text-[26px] font-semibold leading-tight tracking-[-0.02em] text-ink">Browse the plugin marketplace</span>
          </span>
          <ArrowUpRight className="size-6 shrink-0 text-ink transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </section>

      <InDevelopment name="the Plugin Engine" color={orange} />
    </>
  );
}
