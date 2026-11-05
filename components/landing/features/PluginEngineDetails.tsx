import Link from "next/link";
import { ArrowUpRight, Blocks, Command, FileCode2, Folder, PanelRight, Sparkles, Wand2 } from "lucide-react";
import { Accent } from "../ui";

// The Plugin Engine (built in lyrix-cloud, not public until Lyrix Cloud launches). The code sample is a
// shortened copy of lyrix-cloud/plugins/reading-time.ts and uses the real API.
const orange = "#c2410c";
const amber = "#ff9a4d";

const pluginCode = `// plugins/reading-time.ts
import type { LyrixPlugin } from "@lyrix/plugin";

export default {
  name: "reading-time",
  version: "1.0.0",
  setup(lyrix) {
    // A block editors can drop onto any page
    lyrix.addBlock({
      type: "badge",
      label: "Reading time",
      fields: { wordsPerMinute: { type: "number", label: "Words per minute", default: 200 } },
      render: (props, page) => \`<p>\${minutesToRead(page, props.wordsPerMinute)} min read</p>\`,
    });

    // A command in the editor's Ctrl+K palette
    lyrix.addCommand({
      id: "add-to-top",
      label: "Add reading time to the top of the page",
      run: (page) => [{ type: "reading-time/badge", props: { title: "" } }, ...page.elements],
    });
  },
} satisfies LyrixPlugin;`;

const extensionPoints = [
  { Icon: Blocks, title: "Blocks", text: "Ship new widgets your content team can drag onto any page." },
  { Icon: Command, title: "Commands", text: "Add actions to the editor's command palette, from tidy-ups to one-click inserts." },
  { Icon: PanelRight, title: "Editor fields", text: "Give your blocks settings and new field types, like a map location with its own check." },
  { Icon: Sparkles, title: "AI tools", text: "Give Lyrix AI new tools it can call while it builds and edits sites." },
  { Icon: Wand2, title: "Render transforms", text: "Adjust the HTML of blocks and text before it reaches visitors." },
];

const tree: [number, string, "dir" | "file", string?][] = [
  [0, "lyrix/", "dir"],
  [1, "plugins/", "dir"],
  [2, "map-block.ts", "file", "Installed from the Plugin Hub"],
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
              text="Give it a name, a version and a setup function. Inside setup, register whatever you want to add. No manifest format, no proprietary DSL, just TypeScript you can test and version like the rest of your code."
            />
            <p className="reveal mt-6 text-sm text-[#b8a597]">Shortened from a working example plugin. The API may still change before release.</p>
          </div>
          <figure className="reveal overflow-hidden rounded-[20px] border border-white/10 bg-black/40">
            <figcaption className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-xs text-[#b8a597]">
              reading-time.ts
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-[#ff9a4d]">Preview</span>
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
            title="One Plugin Hub,"
            accent="checked before they run."
            text="Plugins are published to the Lyrix Plugin Hub. Every upload is scanned for unsafe code and reviewed by AI; on Lyrix Cloud, each version also needs the Lyrix team's approval and runs in a sandbox. Self-hosted sites will download plugins into a plugins folder, where they're versioned and deployed with your code."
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

    </>
  );
}
