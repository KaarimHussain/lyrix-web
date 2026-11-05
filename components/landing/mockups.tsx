import { Blocks, ChevronDown, Send, Download, KeyRound, Settings, Sparkles, Plus, Puzzle, Copy, FileText, GripVertical, Heading1, Image as ImageIcon, Layers, LayoutPanelTop, Monitor, MoreHorizontal, MousePointerClick, Search, Smartphone, Square, Tablet, Trash2, Type, Video } from "lucide-react";

// Coded product mockups for the feature cards, in the spirit of Linear's: flat white panels,
// real-looking content, a floating panel layered over a back window. Static on purpose.

const back = "absolute rounded-xl border border-[#e7e5e0] bg-[#ffffff]";
const front = "absolute rounded-xl border border-[#e2e0db] bg-[#ffffff] shadow-[0_16px_40px_rgba(28,28,30,0.14)]";

const widgets = [
  { Icon: Heading1, name: "Heading" },
  { Icon: Type, name: "Text" },
  { Icon: ImageIcon, name: "Image" },
  { Icon: MousePointerClick, name: "Button" },
  { Icon: LayoutPanelTop, name: "Container" },
  { Icon: Video, name: "Video" },
];

/** Visual editor: the widgets panel floating over the canvas, with the hero heading selected. */
export function EditorMock() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none font-geist text-[#1c1c1e]">
      {/* Back: the editor window */}
      <div className={`${back} top-0 left-[30%] right-[-12px] bottom-[-10%]`}>
        <div className="flex h-9 items-center gap-3 border-b border-[#e7e5e0] px-3 text-[11px] text-[#6b6b70]">
          <span className="flex items-center gap-1.5 text-[#1c1c1e]"><FileText className="size-3.5" /> Home <ChevronDown className="size-3" /></span>
          <span className="flex items-center gap-2.5"><Monitor className="size-3.5 text-[#1c1c1e]" /><Tablet className="size-3.5" /><Smartphone className="size-3.5" /></span>
          <span className="ml-auto">Saved</span>
        </div>
        <div className="px-[22%] pt-5">
          <div className="flex items-center justify-between text-[10px] text-[#6b6b70]">
            <span className="text-[12px] font-semibold text-[#1c1c1e]">Northwind</span>
            <span className="flex gap-3"><span>Product</span><span>Pricing</span><span>Contact</span></span>
          </div>
          <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.14em] text-[#9b9ba0]">Scheduling</p>
          {/* Selected element */}
          <div className="relative mt-2">
            <div className="absolute -top-6 left-0 flex items-center gap-2 rounded-md border border-[#e2e0db] bg-[#ffffff] px-1.5 py-1 text-[#6b6b70]">
              <GripVertical className="size-3" /><Copy className="size-3" /><Trash2 className="size-3" />
            </div>
            <p className="rounded-sm text-[26px] font-semibold leading-[1.05] tracking-[-0.035em] outline-1 outline-offset-4 outline-[#4a74d9]">Plan the week<br />in one place</p>
          </div>
          <p className="mt-3 max-w-[260px] text-[11px] leading-[1.5] text-[#6b6b70]">Shared calendars, booking links and reminders for small teams.</p>
          <span className="mt-4 inline-block rounded-md bg-[#1c1c1e] px-3 py-1.5 text-[10px] font-medium text-white">Start free trial</span>
        </div>
      </div>

      {/* Front: widgets panel */}
      <div className={`${front} top-[16%] left-0 w-[40%] min-w-[170px] max-w-[220px]`}>
        <div className="flex items-center justify-between border-b border-[#e2e0db] px-3 py-2.5 text-[12px] font-medium">
          <span className="flex items-center gap-2"><Layers className="size-3.5 text-[#6b6b70]" /> Elements</span>
          <MoreHorizontal className="size-3.5 text-[#9b9ba0]" />
        </div>
        <div className="p-2.5">
          <div className="flex items-center gap-2 rounded-md border border-[#e2e0db] px-2 py-1.5 text-[11px] text-[#9b9ba0]"><Search className="size-3" /> Search widgets</div>
          <p className="mt-3 mb-1.5 text-[10px] font-medium text-[#9b9ba0]">Basic</p>
          <div className="grid grid-cols-3 gap-1.5">
            {widgets.map(({ Icon, name }) => (
              <span key={name} className={`flex flex-col items-center gap-1.5 rounded-md py-2.5 text-[9.5px] ${name === "Heading" ? "bg-[#f2f1ee] text-[#1c1c1e]" : "text-[#6b6b70]"}`}>
                <Icon className="size-4" strokeWidth={1.6} />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Each page lists the sections it's built from; the shared Header block is the same on all of them.
const usedOn = [
  { page: "Home", path: "/", section: "Hero" },
  { page: "Pricing", path: "/pricing", section: "Plans" },
  { page: "Contact", path: "/contact", section: "Form" },
  { page: "Changelog", path: "/changelog", section: "Posts" },
];

/** Reusable blocks: the Header block's settings floating over the list of pages that use it. */
export function BlocksMock() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none font-geist text-[#1c1c1e]">
      {/* Back: pages that use the block */}
      <div className={`${back} top-0 left-[22%] right-[-12px] bottom-[-10%]`}>
        <div className="flex h-9 items-center gap-2 border-b border-[#e7e5e0] px-3 text-[11px]">
          <FileText className="size-3.5 text-[#6b6b70]" /> Pages <span className="text-[#9b9ba0]">4</span>
        </div>
        <div className="flex gap-3 border-b border-[#efede9] py-1.5 pr-3 pl-[38%] text-[9.5px] text-[#9b9ba0]">
          <span className="w-16">Page</span><span className="w-16">Path</span><span>Sections</span>
        </div>
        {usedOn.map(({ page, path, section }) => (
          <div key={page} className="flex items-center gap-3 border-b border-[#efede9] py-2.5 pr-3 pl-[38%] text-[11px]">
            <span className="w-16 text-[#1c1c1e]">{page}</span>
            <span className="w-16 font-mono text-[10px] text-[#9b9ba0]">{path}</span>
            <span className="flex items-center gap-1 rounded-full border border-[#c9c6bf] bg-[#f2f1ee] px-1.5 py-0.5 text-[9.5px] text-[#1c1c1e]"><Blocks className="size-2.5" /> Header</span>
            <span className="rounded-full border border-[#e2e0db] px-1.5 py-0.5 text-[9.5px] text-[#6b6b70]">{section}</span>
            <span className="rounded-full border border-[#e2e0db] px-1.5 py-0.5 text-[9.5px] text-[#6b6b70]">Footer</span>
          </div>
        ))}
      </div>

      {/* Front: the block */}
      <div className={`${front} top-[12%] left-0 w-[48%] min-w-[190px] max-w-[250px]`}>
        <div className="flex items-center gap-2 border-b border-[#e2e0db] px-3 py-2.5">
          <span className="grid size-5 place-items-center rounded bg-[#f2f1ee]"><Blocks className="size-3 text-[#1c1c1e]" /></span>
          <span className="text-[12px] font-medium">Header</span>
          <span className="font-mono text-[10px] text-[#9b9ba0]">shared block</span>
        </div>
        <div className="space-y-2.5 p-3 text-[11px]">
          {[["Logo", "Northwind"], ["Links", "Product, Pricing, Contact"], ["Button", "Start free trial"]].map(([k, v]) => (
            <div key={k}>
              <p className="mb-1 text-[10px] text-[#9b9ba0]">{k}</p>
              <p className="truncate rounded-md border border-[#e2e0db] bg-[#fafaf8] px-2 py-1.5 text-[#1c1c1e]">{v}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 border-t border-[#e2e0db] px-3 py-2 text-[10px] text-[#6b6b70]">
          <Square className="size-2.5 fill-[#4cb782] text-[#4cb782]" /> Changes apply to all 4 pages
        </div>
      </div>
    </div>
  );
}

/** Native rendering: the published page in a browser, and its source: plain HTML, no iframe. */
export function RenderMock() {
  const tag = "text-[#2f6fb0]";
  const attr = "text-[#8a5a17]";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none font-geist text-[#1c1c1e]">
      {/* Back: the live page */}
      <div className={`${back} top-0 left-[30%] right-[-12px] bottom-[-10%]`}>
        <div className="flex h-9 items-center gap-3 border-b border-[#e7e5e0] px-3">
          <span className="flex gap-1.5"><i className="size-2 rounded-full bg-[#e2e0db]" /><i className="size-2 rounded-full bg-[#e2e0db]" /><i className="size-2 rounded-full bg-[#e2e0db]" /></span>
          <span className="flex-1 rounded-md bg-[#f2f1ee] px-2.5 py-1 text-[10px] text-[#6b6b70]">northwind.com</span>
        </div>
        <div className="px-[22%] pt-5">
          <div className="flex items-center justify-between text-[10px] text-[#6b6b70]">
            <span className="text-[12px] font-semibold text-[#1c1c1e]">Northwind</span>
            <span className="flex gap-3"><span>Product</span><span>Pricing</span><span>Contact</span></span>
          </div>
          <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.14em] text-[#9b9ba0]">Scheduling</p>
          <p className="mt-2 text-[26px] font-semibold leading-[1.05] tracking-[-0.035em]">Plan the week<br />in one place</p>
          <p className="mt-3 max-w-[260px] text-[11px] leading-[1.5] text-[#6b6b70]">Shared calendars, booking links and reminders for small teams.</p>
        </div>
      </div>

      {/* Front: page source */}
      <div className={`${front} top-[16%] left-0 w-[46%] min-w-[190px] max-w-[250px] overflow-hidden`}>
        <div className="flex items-center justify-between border-b border-[#e2e0db] px-3 py-2.5 text-[12px] font-medium">
          <span>Page source</span>
          <span className="font-mono text-[10px] text-[#9b9ba0]">200 · HTML</span>
        </div>
        <pre className="px-3 py-2.5 font-mono text-[9.5px] leading-[1.7] text-[#6b6b70]">
          <span className={tag}>&lt;header&gt;</span>{"\n"}
          {"  "}<span className={tag}>&lt;a</span> <span className={attr}>href</span>=&quot;/&quot;<span className={tag}>&gt;</span><span className="text-[#1c1c1e]">Northwind</span><span className={tag}>&lt;/a&gt;</span>{"\n"}
          <span className={tag}>&lt;/header&gt;</span>{"\n"}
          <span className={tag}>&lt;section&gt;</span>{"\n"}
          {"  "}<span className={tag}>&lt;p&gt;</span><span className="text-[#1c1c1e]">Scheduling</span><span className={tag}>&lt;/p&gt;</span>{"\n"}
          {"  "}<span className={tag}>&lt;h1&gt;</span><span className="text-[#1c1c1e]">Plan the week</span>{"\n"}
          {"    "}<span className="text-[#1c1c1e]">in one place</span><span className={tag}>&lt;/h1&gt;</span>{"\n"}
          {"  "}<span className={tag}>&lt;a</span> <span className={attr}>href</span>=&quot;/start&quot;<span className={tag}>&gt;</span>{"\n"}
          <span className={tag}>&lt;/section&gt;</span>
        </pre>
      </div>
    </div>
  );
}

const files = [
  { name: "app", depth: 0, dir: true },
  { name: "lyrix-page.json", depth: 1 },
  { name: "pricing", depth: 1, dir: true },
  { name: "lyrix-page.json", depth: 2, open: true },
  { name: "contact", depth: 1, dir: true },
  { name: "lx-components", depth: 0, dir: true },
  { name: "header", depth: 1, dir: true },
  { name: "lyrix-block.json", depth: 2 },
];

/** No lock-in: pages and blocks are JSON files in the repo, reviewed like any other change. */
export function RepoMock() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none font-geist text-[#1c1c1e]">
      {/* Back: the repo */}
      <div className={`${back} top-0 left-[30%] right-[-12px] bottom-[-10%]`}>
        <div className="flex h-9 items-center gap-2 border-b border-[#e7e5e0] px-3 text-[11px]">
          <FileText className="size-3.5 text-[#6b6b70]" /> northwind <span className="text-[#9b9ba0]">main</span>
        </div>
        <div className="py-2 pl-[40%] font-mono text-[10.5px]">
          {files.map(({ name, depth, dir, open }, i) => (
            <p key={i} className={`py-[3px] ${open ? "text-[#1c1c1e]" : dir ? "text-[#1c1c1e]" : "text-[#6b6b70]"}`} style={{ paddingLeft: depth * 14 }}>
              <span className={open ? "rounded bg-[#f2f1ee] px-1" : ""}>{dir ? `${name}/` : name}</span>
              {open && <span className="ml-2 text-[#b7791f]">M</span>}
            </p>
          ))}
        </div>
      </div>

      {/* Front: the diff */}
      <div className={`${front} top-[16%] left-0 w-[50%] min-w-[200px] max-w-[270px] overflow-hidden`}>
        <div className="border-b border-[#e2e0db] px-3 py-2.5">
          <p className="text-[12px] font-medium">Update pricing headline</p>
          <p className="mt-0.5 font-mono text-[9.5px] text-[#9b9ba0]">app/pricing/lyrix-page.json</p>
        </div>
        <div className="py-1.5 font-mono text-[9.5px] leading-[1.75]">
          <p className="px-3 text-[#9b9ba0]">{"  "}&quot;type&quot;: &quot;hero&quot;,</p>
          <p className="bg-[#fdecec] px-3 text-[#a63d3d]">- &quot;title&quot;: &quot;Simple pricing&quot;,</p>
          <p className="bg-[#e7f6ec] px-3 text-[#1f7a45]">+ &quot;title&quot;: &quot;One plan, every feature&quot;,</p>
          <p className="px-3 text-[#9b9ba0]">{"  "}&quot;buttonLabel&quot;: &quot;Start free trial&quot;</p>
        </div>
        <div className="flex items-center justify-between border-t border-[#e2e0db] px-3 py-2 text-[10px] text-[#6b6b70]">
          <span>1 file changed</span>
          <span className="rounded-md bg-[#1c1c1e] px-2 py-0.5 text-white">Commit</span>
        </div>
      </div>
    </div>
  );
}

/** Plugin engine: the site's Plugins page, and the plugin itself: one TypeScript file. */
export function PluginMock() {
  const k = "text-[#8a3ffc]";
  const str = "text-[#1f7a45]";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none font-geist text-[#1c1c1e]">
      {/* Back: install it on a site */}
      <div className={`${back} top-0 left-[30%] right-[-12px] bottom-[-10%]`}>
        <div className="flex h-9 items-center gap-2 border-b border-[#e7e5e0] px-3 text-[11px]">
          <Puzzle className="size-3.5 text-[#6b6b70]" /> Plugins <span className="rounded bg-[#f2f1ee] px-1.5 text-[9.5px] text-[#6b6b70]">Beta</span>
        </div>
        <div className="py-3 pr-3 pl-[40%]">
          <p className="text-[10px] text-[#9b9ba0]">From the Lyrix Plugin Hub</p>
          <div className="mt-2 rounded-lg border border-[#e7e5e0] p-2.5">
            <div className="flex items-center gap-2">
              <span className="text-[11.5px] font-medium">Reading Time</span>
              <span className="font-mono text-[9.5px] text-[#9b9ba0]">v1.0.0</span>
              <span className="ml-auto flex items-center gap-1 rounded-md bg-[#1c1c1e] px-2 py-0.5 text-[9.5px] text-white"><Download className="size-2.5" /> Install</span>
            </div>
            <p className="mt-1.5 text-[10px] leading-[1.5] text-[#6b6b70]">Shows how many minutes a page takes to read.</p>
            <div className="mt-2 flex flex-wrap gap-1 text-[9px] text-[#6b6b70]">
              {["Block", "Command", "AI tool"].map((t) => <span key={t} className="rounded-full border border-[#e2e0db] px-1.5 py-0.5">{t}</span>)}
            </div>
          </div>
          <p className="mt-2.5 text-[9.5px] text-[#9b9ba0]">Approved for Cloud · no extra permissions</p>
        </div>
      </div>

      {/* Front: the plugin file */}
      <div className={`${front} top-[16%] left-0 w-[48%] min-w-[200px] max-w-[260px] overflow-hidden`}>
        <div className="flex items-center justify-between border-b border-[#e2e0db] px-3 py-2.5">
          <span className="font-mono text-[10.5px]">reading-time.ts</span>
          <span className="text-[9.5px] text-[#9b9ba0]">TypeScript</span>
        </div>
        <pre className="px-3 py-2.5 font-mono text-[9.5px] leading-[1.7] text-[#1c1c1e]">
          <span className={k}>export default</span> {"{\n"}
          {"  "}name: <span className={str}>&quot;reading-time&quot;</span>,{"\n"}
          {"  "}version: <span className={str}>&quot;1.0.0&quot;</span>,{"\n"}
          {"  setup(lyrix) {\n"}
          {"    lyrix.addBlock({\n"}
          {"      "}type: <span className={str}>&quot;badge&quot;</span>,{"\n"}
          {"      "}label: <span className={str}>&quot;Reading time&quot;</span>,{"\n"}
          {"    });\n"}
          {"  },\n"}
          {"} "}<span className={k}>satisfies</span> LyrixPlugin;
        </pre>
      </div>
    </div>
  );
}

const people = [
  { initial: "S", name: "Sara", where: "Editing Hero", tint: "#e9e3f7", ink: "#5b3fa8" },
  { initial: "O", name: "Omar", where: "Viewing", tint: "#f7e8de", ink: "#9a4a14" },
];
const activity = [
  ["Sara", "changed the Hero title", "now"],
  ["Omar", "published Pricing", "1h"],
  ["You", "added a Form section", "3h"],
];

/** Team Sync (coming soon): who is on the page, and what changed. A design of the planned feature. */
export function TeamMock() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none font-geist text-[#1c1c1e]">
      {/* Back: the page being edited */}
      <div className={`${back} top-0 left-[30%] right-[-12px] bottom-[-10%]`}>
        <div className="flex h-9 items-center gap-3 border-b border-[#e7e5e0] px-3 text-[11px] text-[#6b6b70]">
          <span className="flex items-center gap-1.5 text-[#1c1c1e]"><FileText className="size-3.5" /> Home</span>
          <span className="ml-auto flex -space-x-1.5">
            {people.map((p) => <span key={p.name} className="grid size-5 place-items-center rounded-full border-2 border-white text-[9px] font-semibold" style={{ background: p.tint, color: p.ink }}>{p.initial}</span>)}
          </span>
        </div>
        <div className="py-6 pr-3 pl-[42%]">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#9b9ba0]">Scheduling</p>
          <div className="relative mt-6 w-fit">
            <span className="absolute -top-[22px] left-0 rounded-t bg-[#8b6fd6] px-1.5 py-0.5 text-[8.5px] font-medium text-white">Sara</span>
            <p className="text-[22px] font-semibold leading-[1.05] tracking-[-0.035em] outline-1 outline-offset-4 outline-[#8b6fd6]">Plan the week<br />in one place</p>
          </div>
          <p className="mt-3 max-w-[220px] text-[10.5px] leading-[1.5] text-[#6b6b70]">Shared calendars, booking links and reminders for small teams.</p>
        </div>
      </div>

      {/* Front: presence and activity */}
      <div className={`${front} top-[16%] left-0 w-[46%] min-w-[190px] max-w-[240px] overflow-hidden`}>
        <p className="border-b border-[#e2e0db] px-3 py-2.5 text-[12px] font-medium">On this page</p>
        <div className="space-y-2 px-3 py-2.5">
          {people.map((p) => (
            <div key={p.name} className="flex items-center gap-2 text-[11px]">
              <span className="grid size-5 place-items-center rounded-full text-[9px] font-semibold" style={{ background: p.tint, color: p.ink }}>{p.initial}</span>
              {p.name}
              <span className="ml-auto text-[10px] text-[#9b9ba0]">{p.where}</span>
            </div>
          ))}
        </div>
        <p className="border-y border-[#e2e0db] px-3 py-1.5 text-[10px] text-[#9b9ba0]">Recent changes</p>
        <div className="space-y-1.5 px-3 py-2.5 text-[10.5px]">
          {activity.map(([who, what, when]) => (
            <p key={what} className="flex gap-1.5"><span className="font-medium">{who}</span><span className="truncate text-[#6b6b70]">{what}</span><span className="ml-auto shrink-0 text-[#9b9ba0]">{when}</span></p>
          ))}
        </div>
      </div>
    </div>
  );
}

const studioNav = [
  { Icon: FileText, label: "Pages", active: true },
  { Icon: Blocks, label: "Blocks" },
  { Icon: Sparkles, label: "AI", soon: true },
  { Icon: Settings, label: "Site", soon: true },
];
const studioPages = [
  { title: "Home", path: "/" },
  { title: "Pricing", path: "/pricing" },
  { title: "Contact", path: "/contact" },
  { title: "Changelog", path: "/changelog" },
];

/** Studio: the /lx-admin dashboard in a self-hosted project, creating a page from just a name. */
export function StudioMock() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none font-geist text-[#1c1c1e]">
      {/* Back: the dashboard */}
      <div className={`${back} top-0 left-0 right-[-12px] bottom-[-10%] flex flex-col overflow-hidden`}>
        <div className="flex h-9 shrink-0 items-center gap-2 border-b border-[#e7e5e0] px-3 text-[11px]">
          <span className="font-semibold">Studio</span>
          <span className="font-mono text-[10px] text-[#9b9ba0]">/lx-admin</span>
          <span className="ml-auto flex items-center gap-1.5 rounded-md bg-[#f2f1ee] px-2 py-0.5 font-mono text-[9.5px] text-[#6b6b70]"><KeyRound className="size-2.5" /> lx-prj-8bf78bf</span>
        </div>
        <div className="flex flex-1">
          <div className="w-[118px] shrink-0 space-y-0.5 border-r max-sm:w-[38px] max-sm:px-1 border-[#e7e5e0] bg-[#faf9f7] p-2">
            {studioNav.map(({ Icon, label, active, soon }) => (
              <p key={label} className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] ${active ? "bg-white text-[#1c1c1e] shadow-[0_1px_2px_rgba(0,0,0,0.06)]" : "text-[#6b6b70]"}`}>
                <Icon className="size-3.5 shrink-0" /> <span className="max-sm:hidden">{label}</span>
                {soon && <span className="ml-auto text-[8.5px] text-[#9b9ba0] max-sm:hidden">Soon</span>}
              </p>
            ))}
          </div>
          <div className="flex-1 p-3">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-medium">Pages <span className="text-[#9b9ba0]">4</span></p>
              <span className="flex items-center gap-1 rounded-md bg-[#1c1c1e] px-2 py-0.5 text-[9.5px] text-white"><Plus className="size-2.5" /> New page</span>
            </div>
            <div className="mt-2.5 overflow-hidden rounded-lg border border-[#e7e5e0]">
              {studioPages.map(({ title, path }, i) => (
                <div key={title} className={`flex items-center gap-2.5 px-3 py-2 text-[11px] ${i ? "border-t border-[#efede9]" : ""}`}>
                  <FileText className="size-3.5 text-[#9b9ba0]" />
                  {title}
                  <span className="font-mono text-[9.5px] text-[#9b9ba0] max-sm:hidden">{path}</span>
                  <span className="ml-auto shrink-0 rounded-md border border-[#e2e0db] px-2 py-0.5 text-[9.5px] text-[#6b6b70]">Open<span className="max-sm:hidden"> in editor</span></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Front: new page from a name */}
      <div className={`${front} right-[6%] bottom-[6%] w-[44%] min-w-[200px] max-w-[250px] overflow-hidden max-md:hidden`}>
        <p className="border-b border-[#e2e0db] px-3 py-2.5 text-[12px] font-medium">New page</p>
        <div className="space-y-2 p-3 text-[11px]">
          <p className="text-[10px] text-[#9b9ba0]">Name</p>
          <p className="rounded-md border border-[#c9c6bf] bg-white px-2 py-1.5">About us</p>
          <p className="flex items-center justify-between text-[10px] text-[#9b9ba0]">URL <span className="font-mono text-[#1c1c1e]">/about-us</span></p>
          <p className="flex items-center justify-between text-[10px] text-[#9b9ba0]">File <span className="font-mono text-[#6b6b70]">app/about-us/page.tsx</span></p>
        </div>
        <div className="flex justify-end gap-1.5 border-t border-[#e2e0db] px-3 py-2 text-[10px]">
          <span className="rounded-md border border-[#e2e0db] px-2 py-0.5 text-[#6b6b70]">Cancel</span>
          <span className="rounded-md bg-[#1c1c1e] px-2 py-0.5 text-white">Create page</span>
        </div>
      </div>
    </div>
  );
}

const fields = [
  ["Eyebrow", "Scheduling"],
  ["Title", "Plan the week in one place"],
  ["Body", "Shared calendars, booking links and reminders for small teams."],
  ["Button label", "Start free trial"],
  ["Button link", "/signup"],
];
const tree = [
  { name: "Header", depth: 0, block: true },
  { name: "Hero", depth: 0, selected: true },
  { name: "Features", depth: 0 },
  { name: "Feature card", depth: 1 },
  { name: "Feature card", depth: 1 },
  { name: "Feature card", depth: 1 },
  { name: "Footer", depth: 0, block: true },
];
const features = [
  ["Shared calendars", "Everyone sees the same week."],
  ["Booking links", "Let clients pick a time."],
  ["Reminders", "Fewer missed meetings."],
];

/** Product demo: the whole editor, with the hero selected and its settings open. */
export function DemoMock() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 flex select-none flex-col bg-white font-geist text-[#1c1c1e]">
      {/* Top bar */}
      <div className="flex h-11 shrink-0 items-center gap-3 border-b border-[#e7e5e0] px-4 text-[12px]">
        <span className="flex items-center gap-1.5 font-medium"><FileText className="size-4 text-[#6b6b70]" /> Home <ChevronDown className="size-3.5 text-[#9b9ba0]" /></span>
        <span className="mx-auto flex items-center gap-0.5 rounded-lg bg-[#f2f1ee] p-0.5 max-sm:hidden">
          <span className="grid size-7 place-items-center rounded-md bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]"><Monitor className="size-3.5" /></span>
          <span className="grid size-7 place-items-center text-[#9b9ba0]"><Tablet className="size-3.5" /></span>
          <span className="grid size-7 place-items-center text-[#9b9ba0]"><Smartphone className="size-3.5" /></span>
        </span>
        <span className="text-[11px] text-[#9b9ba0] max-sm:ml-auto">Saved</span>
        <span className="flex items-center gap-1.5 rounded-md bg-[#2563c9] px-3 py-1.5 text-[11px] font-medium text-white"><Send className="size-3" /> Publish</span>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Inspector */}
        <div className="w-[230px] shrink-0 border-r border-[#e7e5e0] max-md:hidden">
          <div className="flex items-center gap-2 border-b border-[#e7e5e0] px-3 py-2.5">
            <span className="grid size-6 place-items-center rounded-md bg-[#f2f1ee]"><Heading1 className="size-3.5" /></span>
            <span className="text-[12px] font-medium">Edit Hero</span>
            <span className="ml-auto flex gap-2 text-[#9b9ba0]"><Copy className="size-3.5" /><Trash2 className="size-3.5" /></span>
          </div>
          <div className="flex border-b border-[#e7e5e0] px-3 text-[11px]">
            {["Content", "Style", "Advanced"].map((t, i) => <span key={t} className={`px-2 py-2 ${i ? "text-[#9b9ba0]" : "border-b-2 border-[#1c1c1e] font-medium"}`}>{t}</span>)}
          </div>
          <div className="space-y-2.5 p-3">
            {fields.map(([k, v]) => (
              <div key={k}>
                <p className="mb-1 text-[10px] text-[#9b9ba0]">{k}</p>
                <p className={`rounded-md border border-[#e2e0db] bg-[#fafaf8] px-2 py-1.5 text-[11px] leading-[1.45] ${k === "Title" ? "border-[#4a74d9] bg-white" : ""}`}>{v}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Canvas */}
        <div className="relative min-w-0 flex-1 bg-[#f4f3f0] p-5 max-sm:p-3">
          <div className="h-full overflow-hidden rounded-lg border border-[#e7e5e0] bg-white">
            <div className="flex items-center justify-between border-b border-[#f0eee9] px-[7%] py-3 text-[11px] text-[#6b6b70]">
              <span className="text-[13px] font-semibold text-[#1c1c1e]">Northwind</span>
              <span className="flex items-center gap-4 max-sm:hidden"><span>Product</span><span>Pricing</span><span className="rounded-md bg-[#1c1c1e] px-2.5 py-1 text-white">Start free trial</span></span>
            </div>
            <div className="px-[7%] pt-9 max-sm:pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9b9ba0]">Scheduling</p>
              <div className="relative mt-9 w-fit">
                <span className="absolute -top-[30px] left-0 flex items-center gap-2 rounded-md border border-[#e2e0db] bg-white px-1.5 py-1 text-[#6b6b70] shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
                  <GripVertical className="size-3" /><Copy className="size-3" /><Trash2 className="size-3" />
                </span>
                <p className="text-[clamp(1.5rem,4vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.04em] outline-1 outline-offset-[6px] outline-[#4a74d9]">Plan the week<br />in one place</p>
              </div>
              <p className="mt-4 max-w-[340px] text-[12px] leading-[1.55] text-[#6b6b70]">Shared calendars, booking links and reminders for small teams.</p>
              <span className="mt-5 inline-block rounded-md bg-[#1c1c1e] px-3.5 py-2 text-[11px] font-medium text-white">Start free trial</span>
              <div className="mt-9 grid grid-cols-3 gap-3 max-sm:mt-6 max-sm:grid-cols-1 max-sm:gap-2">
                {features.map(([t, d]) => (
                  <div key={t} className="rounded-lg border border-[#f0eee9] p-3">
                    <p className="text-[11.5px] font-medium">{t}</p>
                    <p className="mt-1 text-[10.5px] text-[#9b9ba0]">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Navigator */}
        <div className="w-[190px] shrink-0 border-l border-[#e7e5e0] max-lg:hidden">
          <p className="flex items-center gap-2 border-b border-[#e7e5e0] px-3 py-2.5 text-[12px] font-medium"><Layers className="size-3.5 text-[#6b6b70]" /> Navigator</p>
          <div className="p-2 text-[11px]">
            {tree.map(({ name, depth, block, selected }, i) => (
              <p key={i} className={`flex items-center gap-1.5 rounded-md py-1.5 pr-2 ${selected ? "bg-[#eef3fc] text-[#2563c9]" : "text-[#6b6b70]"}`} style={{ paddingLeft: 8 + depth * 14 }}>
                {block ? <Blocks className="size-3" /> : <LayoutPanelTop className="size-3" />}
                {name}
                {block && <span className="ml-auto font-mono text-[9px] text-[#9b9ba0]">block</span>}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
