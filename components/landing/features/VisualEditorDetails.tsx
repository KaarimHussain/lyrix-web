import { Monitor, Smartphone, Tablet } from "lucide-react";
import { Accent } from "../ui";

// Facts below mirror the starter's /lx-admin editor (lyrix-starter): widget list, panels, viewports, shortcuts, page JSON.
const blue = "#4f6bff";

const widgets = [
  "Hero", "Heading", "Text", "Image", "Video", "Button", "CTA", "Feature grid", "Image box", "Icon box", "Icon",
  "Icon list", "Testimonial", "Accordion", "Tabs", "Alert", "Star rating", "Progress bar", "Social icons",
  "Divider", "Spacer", "Container",
];

// Only in lyrix-cloud's editor so far.
const cloudWidgets = ["Navbar", "Form", "Gallery", "Carousel", "Logo cloud", "Pricing table", "Counter", "Countdown", "Team card", "Before / after"];

const shortcuts: [string[], string][] = [
  [["Ctrl", "Z"], "Undo"],
  [["Ctrl", "Y"], "Redo"],
  [["Ctrl", "C"], "Copy"],
  [["Ctrl", "X"], "Cut"],
  [["Ctrl", "V"], "Paste"],
  [["Ctrl", "D"], "Duplicate"],
  [["Del"], "Delete"],
];

const devices = [
  { label: "Desktop", size: "w-[220px] h-[140px] max-sm:w-[150px] max-sm:h-[96px]", Icon: Monitor },
  { label: "Tablet", size: "w-[110px] h-[140px] max-sm:w-[76px] max-sm:h-[96px]", Icon: Tablet },
  { label: "Mobile", size: "w-[64px] h-[120px] max-sm:w-[44px] max-sm:h-[84px]", Icon: Smartphone },
];

const pageJson = `{
  "version": 1,
  "title": "Home",
  "path": "/",
  "elements": [
    {
      "id": "hero-1",
      "type": "hero",
      "props": {
        "title": "Build pages visually",
        "buttonLabel": "Get started",
        "buttonHref": "/register"
      }
    },
    {
      "id": "pricing",
      "type": "block-ref",
      "props": { "title": "Pricing", "blockSlug": "pricing" }
    }
  ]
}`;

function Heading({ kicker, title, accent, text, dark }: { kicker: string; title: string; accent: string; text?: string; dark?: boolean }) {
  return (
    <header className="reveal max-w-[640px]">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: dark ? "#7c93ff" : blue }}>{kicker}</p>
      <h2 className={`mt-4 text-[clamp(2.25rem,4.2vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] ${dark ? "text-paper" : "text-ink"}`}>
        {title} <Accent className={dark ? "text-[#7c93ff]" : "text-[#3b5bc4]"}><span className="text-[1.13em]">{accent}</span></Accent>
      </h2>
      {text && <p className={`mt-4 text-lg leading-[1.5] ${dark ? "text-[#c8d0f0]" : "text-stone"}`}>{text}</p>}
    </header>
  );
}

/** Illustrative mock of the /lx-admin editor, built in HTML so it stays crisp at any size. */
function EditorMock() {
  return (
    <div aria-hidden className="reveal mt-12 overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_30px_80px_-30px_rgba(2,3,15,0.35)]">
      <div className="flex items-center justify-between gap-4 border-b border-line bg-[#f7f5f0] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#e5857a]" />
          <span className="size-2.5 rounded-full bg-[#e8c06a]" />
          <span className="size-2.5 rounded-full bg-[#7cc48e]" />
          <span className="ml-3 font-mono text-xs text-stone">/lx-admin/editor · Home</span>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-white p-1 max-sm:hidden">
          {devices.map(({ label, Icon }, i) => (
            <span key={label} className={`grid size-7 place-items-center rounded-full ${i === 0 ? "bg-ink text-paper" : "text-stone"}`}>
              <Icon className="size-3.5" />
            </span>
          ))}
        </div>
        <span className="rounded-md bg-leaf px-3 py-1.5 text-xs font-semibold text-white">Publish</span>
      </div>
      <div className="grid min-h-[420px] grid-cols-[200px_1fr_220px] max-lg:grid-cols-1">
        <div className="border-r border-line p-4 max-lg:hidden">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">Elements</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {widgets.slice(0, 10).map((w) => (
              <span key={w} className="rounded-lg border border-line px-2 py-2 text-center text-[11px] text-ink">{w}</span>
            ))}
          </div>
        </div>
        <div className="bg-[radial-gradient(#e8e4dd_1px,transparent_1px)] bg-[size:16px_16px] p-8 max-sm:p-4">
          <div className="mx-auto max-w-[460px] space-y-3">
            <div className="relative rounded-xl bg-[#02030f] p-6 outline-2 outline-offset-2 outline-solid" style={{ outlineColor: blue }}>
              <span className="absolute -top-3 left-3 rounded px-1.5 py-0.5 font-mono text-[10px] text-white" style={{ background: blue }}>Hero</span>
              <span className="block h-2 w-16 rounded-full bg-[#7c93ff]" />
              <span className="mt-3 block h-4 w-3/4 rounded bg-white/90" />
              <span className="mt-2 block h-4 w-1/2 rounded bg-white/90" />
              <span className="mt-4 block h-7 w-24 rounded-md bg-leaf" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg border border-line bg-white p-3">
                  <span className="block size-5 rounded bg-[#dce6f7]" />
                  <span className="mt-2 block h-2 w-3/4 rounded bg-line" />
                  <span className="mt-1.5 block h-2 w-1/2 rounded bg-line" />
                </div>
              ))}
            </div>
            <div className="rounded-lg border-2 border-dashed border-[#c8d0f0] p-3 text-center font-mono text-[11px]" style={{ color: blue }}>
              Drop a widget here
            </div>
          </div>
        </div>
        <div className="border-l border-line p-4 max-lg:hidden">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">Settings · Hero</p>
          {["Eyebrow", "Title", "Body", "Button label", "Button link"].map((f, i) => (
            <div key={f} className="mt-3">
              <span className="text-[11px] text-stone">{f}</span>
              <span className="mt-1 block h-7 rounded-md border" style={{ borderColor: i === 1 ? blue : "#e8e4dd" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function VisualEditorDetails() {
  return (
    <>
      <section className="px-4 pb-28 font-geist">
        <div className="mx-auto max-w-[1160px]">
          <Heading
            kicker="Inside /lx-admin"
            title="One canvas,"
            accent="three panels."
            text="Open it from your Lyrix Cloud dashboard, or at /lx-admin in a self-hosted project, and edit the real pages of your site."
          />
          <EditorMock />
          <div className="reveal-group mt-8 grid gap-5 md:grid-cols-3">
            {[
              ["Elements", "Every widget and saved block, ready to drag onto the canvas."],
              ["Settings", "Edit the selected element's content and links, and see the canvas update as you type."],
              ["Layers", "See the page as a tree, reorder sections, and select anything nested inside a container."],
            ].map(([t, d], i) => (
              <div key={t} className="border-t-2 pt-5" style={{ borderColor: i === 0 ? blue : "#e8e4dd" }}>
                <h3 className="text-lg font-semibold text-ink">{t}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-stone">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#02030f] px-4 py-28 font-geist">
        <div className="mx-auto max-w-[1160px]">
          <Heading
            dark
            kicker="The widget library"
            title={`${widgets.length + cloudWidgets.length} widgets,`}
            accent="ready to drop in."
            text="Start from the built-in set, then save any section as a block and reuse it on every page. Edit the block once and every page using it updates."
          />
          <ul className="reveal-group mt-12 flex flex-wrap gap-2.5">
            {widgets.map((w) => (
              <li key={w} className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[15px] text-[#e4e8ff]">{w}</li>
            ))}
            {cloudWidgets.map((w) => (
              <li key={w} className="rounded-full border border-[#7c93ff]/60 bg-white/[0.04] px-4 py-2 text-[15px] text-[#e4e8ff]">{w} <span className="text-xs text-[#7c93ff]">Cloud</span></li>
            ))}
            <li className="rounded-full bg-[#7c93ff] px-4 py-2 text-[15px] font-medium text-[#02030f]">+ your own blocks</li>
          </ul>
        </div>
      </section>

      <section className="px-4 py-28 font-geist">
        <div className="mx-auto grid max-w-[1160px] gap-16 lg:grid-cols-2">
          <div>
            <Heading
              kicker="Responsive preview"
              title="Check every"
              accent="screen size."
              text="Switch the canvas between desktop, tablet and mobile while you edit, so nothing ships broken on a phone."
            />
            <div aria-hidden className="reveal mt-10 flex items-end gap-5 max-sm:gap-3">
              {devices.map(({ label, size, Icon }) => (
                <div key={label} className="text-center">
                  <div className={`${size} rounded-xl border-2 border-ink/80 bg-white p-2`}>
                    <span className="block h-1/3 rounded bg-[#02030f]" />
                    <span className="mt-1.5 block h-2 w-2/3 rounded bg-line" />
                    <span className="mt-1 block h-2 w-1/2 rounded bg-line" />
                  </div>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-stone"><Icon className="size-3.5" />{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Heading
              kicker="Built for speed"
              title="Keyboard"
              accent="first."
              text="Every edit goes into history, so you can experiment freely and step back at any time."
            />
            <ul className="reveal mt-10 divide-y divide-line rounded-[22px] border border-line bg-cream px-6">
              {shortcuts.map(([keys, label]) => (
                <li key={label} className="flex items-center justify-between py-3.5">
                  <span className="text-[15px] text-ink">{label}</span>
                  <span className="flex gap-1.5">
                    {keys.map((k) => (
                      <kbd key={k} className="min-w-8 rounded-md border border-b-2 border-line bg-white px-2 py-1 text-center font-mono text-xs text-ink">{k}</kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-stone">Use ⌘ instead of Ctrl on macOS.</p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 font-geist">
        <div className="mx-auto grid max-w-[1160px] items-center gap-12 rounded-[34px] bg-[#f5f1ea] p-14 max-md:p-7 lg:grid-cols-2">
          <div className="reveal">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: blue }}>When you hit publish</p>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
              Your page becomes <Accent className="text-[#3b5bc4]"><span className="text-[1.13em]">plain JSON.</span></Accent>
            </h2>
            <p className="mt-4 text-lg leading-[1.5] text-stone">
              Nothing is locked away. Self-hosted, each page is a JSON file in your repo that you can diff, review in a pull request, and roll back like any other code. The renderer turns it into real React on the server.
            </p>
          </div>
          <pre className="reveal overflow-x-auto rounded-[20px] bg-[#02030f] p-6 font-mono text-[13px] leading-[1.7] text-[#c8d0f0]">
            <code>{pageJson}</code>
          </pre>
        </div>
      </section>
    </>
  );
}
