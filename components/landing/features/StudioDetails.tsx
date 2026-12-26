import { Boxes, Check, FileText, Plus, Settings, Sparkles, Trash2 } from "lucide-react";
import { Accent } from "../ui";

// Studio is the /lx-admin dashboard in the starter. Pages and Blocks work today
// (create, open in the editor, delete); the AI and Site tabs are still placeholders.
const rose = "#be123c";
const pink = "#ff6b80";

const tabs = [
  { Icon: Sparkles, label: "AI", text: "Generate copy, sections, and quick edits.", live: false },
  { Icon: FileText, label: "Pages", text: "Compose pages from Lyrix blocks.", live: true },
  { Icon: Boxes, label: "Blocks", text: "Create reusable project components.", live: true },
  { Icon: Settings, label: "Site", text: "Manage project settings and publishing.", live: false },
];

const pages = [
  { title: "Home", path: "/" },
  { title: "About us", path: "/about-us" },
  { title: "Pricing", path: "/pricing" },
  { title: "Contact", path: "/contact" },
];

const steps = [
  ["Name it", "Give the page a name. Lyrix turns it into a clean URL slug, like “About us” → /about-us."],
  ["Lyrix creates the route", "A real page.tsx is written into your app folder, ready for Next.js to serve."],
  ["Open it in the editor", "Jump straight into the visual editor and start dropping in widgets and blocks."],
];

function Heading({ kicker, title, accent, text, dark }: { kicker: string; title: string; accent: string; text?: string; dark?: boolean }) {
  return (
    <header className="reveal max-w-[640px]">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: dark ? pink : rose }}>{kicker}</p>
      <h2 className={`mt-4 text-[clamp(2.25rem,4.2vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] ${dark ? "text-paper" : "text-ink"}`}>
        {title} <Accent className={dark ? "text-[#ff6b80]" : "text-[#be123c]"}><span className="text-[1.13em]">{accent}</span></Accent>
      </h2>
      {text && <p className={`mt-4 text-lg leading-[1.5] ${dark ? "text-[#ebc9cf]" : "text-stone"}`}>{text}</p>}
    </header>
  );
}

/** Illustrative mock of the /lx-admin dashboard's Pages tab. */
function DashboardMock() {
  return (
    <div aria-hidden className="reveal mt-12 overflow-hidden rounded-[22px] border border-white/10 bg-white shadow-[0_30px_80px_-30px_rgba(18,0,4,0.6)]">
      <div className="grid min-h-[400px] grid-cols-[210px_1fr] max-md:grid-cols-1">
        <aside className="border-r border-line bg-[#f7f5f0] p-4 max-md:hidden">
          <p className="px-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">lx-admin</p>
          <ul className="mt-4 space-y-1">
            {tabs.map(({ Icon, label }) => (
              <li key={label} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${label === "Pages" ? "bg-white font-medium text-ink shadow-sm" : "text-stone"}`}>
                <Icon className="size-4" style={label === "Pages" ? { color: rose } : undefined} />
                {label}
              </li>
            ))}
          </ul>
        </aside>
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-lg font-semibold text-ink">Pages</p>
              <p className="text-sm text-stone">Manage and create pages for your website.</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white" style={{ background: rose }}>
              <Plus className="size-3.5" /> New page
            </span>
          </div>
          <ul className="mt-6 divide-y divide-line rounded-xl border border-line">
            {pages.map((p, i) => (
              <li key={p.path} className={`flex items-center gap-3 px-4 py-3.5 ${i === 1 ? "bg-[#fff1f2]" : ""}`}>
                <FileText className="size-4 text-stone" />
                <span className="text-sm font-medium text-ink">{p.title}</span>
                <span className="font-mono text-xs text-stone">{p.path}</span>
                <span className="ml-auto flex items-center gap-3">
                  {i === 1 && <span className="rounded-md border border-line bg-white px-2.5 py-1 text-xs font-medium text-ink">Open in editor</span>}
                  {p.path !== "/" && <Trash2 className="size-4 text-stone/60" />}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function StudioDetails() {
  return (
    <>
      <section className="bg-[#120004] px-4 py-28 font-geist">
        <div className="mx-auto max-w-[1160px]">
          <Heading
            dark
            kicker="Self-hosted: inside /lx-admin"
            title="Your project's"
            accent="home base."
            text="Studio is the dashboard that ships with your project. Sign in with your project ID, see every page and block in one list, and open any of them in the editor."
          />
          <DashboardMock />
        </div>
      </section>

      <section className="px-4 py-28 font-geist">
        <div className="mx-auto max-w-[1160px]">
          <Heading
            kicker="Four sections"
            title="Everything,"
            accent="one sidebar away."
            text="In the self-hosted version, Pages and Blocks are ready today. AI and Site settings are on the way there; Lyrix Cloud already has both."
          />
          <div className="reveal-group mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tabs.map(({ Icon, label, text, live }) => (
              <div key={label} className={`rounded-[22px] p-6 ${live ? "bg-[#f5f1ea]" : "border border-dashed border-line"}`}>
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-[10px]" style={live ? { background: "#fde2e7", color: rose } : { background: "#f1eee7", color: "#5e5b55" }}>
                    <Icon className="size-5" />
                  </span>
                  {live ? (
                    <span className="flex items-center gap-1 rounded-full bg-mint px-2.5 py-1 text-xs font-medium text-leaf"><Check className="size-3" />Available</span>
                  ) : (
                    <span className="rounded-full bg-[#f1eee7] px-2.5 py-1 text-xs font-medium text-stone">Coming soon</span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{label}</h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-stone">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 font-geist">
        <div className="mx-auto max-w-[1160px]">
          <Heading
            kicker="New page"
            title="From name"
            accent="to live route."
            text="Creating a page takes one field. Lyrix handles the file, the slug and the route."
          />
          <ol className="reveal-group mt-12 grid gap-5 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} className="rounded-[22px] border border-line bg-cream p-7">
                <span className="font-mono text-sm font-semibold" style={{ color: rose }}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-stone">{text}</p>
              </li>
            ))}
          </ol>
          <p className="reveal mt-6 text-sm text-stone">
            Built-in guardrails: the home page can&apos;t be deleted, and reserved paths like /api and /lx-admin can&apos;t be used as page slugs.
          </p>
        </div>
      </section>
    </>
  );
}
