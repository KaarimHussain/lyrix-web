import Link from "next/link";
import { ArrowUpRight, Check, MousePointer2, Minus } from "lucide-react";
import { Accent } from "../ui";
import { InDevelopment } from "./InDevelopment";

// Team Sync is in development. Capabilities come from the pricing/comparison copy and the roadmap
// (presence, version history, role-based permissions). The mocks are concepts and are labelled as such.
const slate = "#334155";
const silver = "#cfcfcf";

const people = [
  { name: "Maya", role: "Editor", color: "#4f6bff", at: "left-[18%] top-[30%]" },
  { name: "Dev", role: "Developer", color: "#258651", at: "left-[62%] top-[52%]" },
  { name: "Client", role: "Reviewer", color: "#e5485f", at: "left-[40%] top-[78%]" },
];

const permissions: [string, boolean, boolean, boolean][] = [
  ["Edit page content", true, true, false],
  ["Publish pages", true, true, false],
  ["Change blocks and schemas", true, false, false],
  ["Push to production", true, false, false],
  ["Leave comments", true, true, true],
];

const history = [
  { who: "Maya", what: "published Home", when: "2 min ago", tone: "#258651" },
  { who: "Dev", what: "added a Pricing block", when: "1 hr ago", tone: "#4f6bff" },
  { who: "Maya", what: "reverted About us to v12", when: "Yesterday", tone: "#c26a2e" },
  { who: "Client", what: "commented on Hero", when: "Yesterday", tone: "#e5485f" },
];

function Heading({ kicker, title, accent, text, dark }: { kicker: string; title: string; accent: string; text?: string; dark?: boolean }) {
  return (
    <header className="reveal max-w-[640px]">
      <p className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "text-[#cfcfcf]" : "text-stone"}`}>{kicker}</p>
      <h2 className={`mt-4 text-[clamp(2.25rem,4.2vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] ${dark ? "text-paper" : "text-ink"}`}>
        {title} <Accent className={dark ? "text-[#cfcfcf]" : "text-[#334155]"}><span className="text-[1.13em]">{accent}</span></Accent>
      </h2>
      {text && <p className={`mt-4 text-lg leading-[1.5] ${dark ? "text-[#a3a3a3]" : "text-stone"}`}>{text}</p>}
    </header>
  );
}

function ConceptTag({ dark }: { dark?: boolean }) {
  return (
    <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] ${dark ? "bg-white/10 text-[#cfcfcf]" : "bg-[#e2e8f0] text-[#334155]"}`}>Concept</span>
  );
}

/** Concept: a shared canvas with teammates' live cursors. */
function PresenceMock() {
  return (
    <div aria-hidden className="reveal relative mt-12 overflow-hidden rounded-[22px] border border-white/10 bg-[#111] p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-[#a3a3a3]">Home · editing now</span>
        <span className="flex items-center gap-3">
          <span className="flex -space-x-2">
            {people.map((p) => (
              <span key={p.name} className="grid size-7 place-items-center rounded-full border-2 border-[#111] text-[11px] font-semibold text-white" style={{ background: p.color }}>
                {p.name[0]}
              </span>
            ))}
          </span>
          <ConceptTag dark />
        </span>
      </div>
      <div className="relative mt-6 h-[300px] rounded-[16px] bg-[#1a1a1a] p-6 max-sm:h-[260px]">
        <span className="block h-3 w-24 rounded-full bg-white/15" />
        <span className="mt-4 block h-6 w-2/3 rounded bg-white/25" />
        <span className="mt-2 block h-6 w-1/2 rounded bg-white/25" />
        <div className="mt-8 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-20 rounded-lg bg-white/[0.06] ring-1 ring-white/10" />
          ))}
        </div>
        {people.map((p) => (
          <span key={p.name} className={`absolute ${p.at} flex items-start`}>
            <MousePointer2 className="size-5 fill-current" style={{ color: p.color }} />
            <span className="mt-4 -ml-1 rounded-md px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-white" style={{ background: p.color }}>
              {p.name} · {p.role}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function TeamSyncDetails() {
  return (
    <>
      <section className="bg-[#070707] px-4 py-28 font-geist">
        <div className="mx-auto max-w-[1160px]">
          <Heading
            dark
            kicker="Live presence"
            title="See who's editing,"
            accent="as it happens."
            text="Writers, designers and developers on the same page at once, each with their own cursor. No more overwriting each other's work or asking who has the page open."
          />
          <PresenceMock />
        </div>
      </section>

      <section className="px-4 py-28 font-geist">
        <div className="mx-auto grid max-w-[1160px] gap-16 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <Heading
              kicker="Roles and permissions"
              title="The right access"
              accent="for everyone."
              text="Invite clients and editors without handing over the keys. Decide who can edit content, change blocks, or push to production."
            />
            <div className="reveal mt-10 overflow-hidden rounded-[22px] border border-line bg-cream">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <span className="font-mono text-xs text-stone">Project permissions</span>
                <ConceptTag />
              </div>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-stone">
                    <th className="px-5 py-3 font-medium" />
                    {["Owner", "Editor", "Client"].map((r) => (
                      <th key={r} scope="col" className="px-3 py-3 text-center font-medium">{r}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {permissions.map(([label, ...cells]) => (
                    <tr key={label} className="border-t border-line">
                      <th scope="row" className="px-5 py-3 font-normal text-ink">{label}</th>
                      {cells.map((ok, i) => (
                        <td key={i} className="px-3 py-3 text-center">
                          {ok ? <Check className="mx-auto size-4 text-leaf" aria-label="Allowed" /> : <Minus className="mx-auto size-4 text-line" aria-label="Not allowed" />}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <Heading
              kicker="Activity and history"
              title="Every change,"
              accent="on the record."
              text="Each save, publish and revert is tracked, so you can see what changed and roll a page back to an earlier version."
            />
            <div className="reveal mt-10 rounded-[22px] border border-line bg-cream p-5">
              <div className="flex items-center justify-between px-1 pb-3">
                <span className="font-mono text-xs text-stone">Activity</span>
                <ConceptTag />
              </div>
              <ol className="relative space-y-1">
                <span aria-hidden className="absolute top-3 bottom-3 left-[13px] w-px bg-line" />
                {history.map((h, i) => (
                  <li key={i} className="relative flex items-center gap-4 rounded-xl px-1 py-3">
                    <span className="relative grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white" style={{ background: h.tone }}>
                      {h.who[0]}
                    </span>
                    <span className="text-[15px] text-ink"><span className="font-semibold">{h.who}</span> {h.what}</span>
                    <span className="ml-auto shrink-0 text-xs text-stone">{h.when}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 font-geist">
        <div className="reveal mx-auto grid max-w-[1160px] overflow-hidden rounded-[26px] border border-line md:grid-cols-2">
          <div className="bg-[#070707] p-8 text-paper">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: silver }}>With Lyrix Cloud</p>
            <h3 className="mt-4 text-[26px] font-semibold tracking-[-0.02em]">Planned for teams</h3>
            <ul className="mt-5 space-y-3 text-[15px] text-[#d4d4d4]">
              {["Invite clients and editors, with permissions", "Team collaboration and activity history", "Managed project sync"].map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-[#5fd99a]" />{t}</li>
              ))}
            </ul>
            <Link href="/pricing" className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-paper">
              See Cloud pricing <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="bg-cream p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-stone">Self-hosted</p>
            <h3 className="mt-4 text-[26px] font-semibold tracking-[-0.02em] text-ink">Not included</h3>
            <p className="mt-5 text-[15px] leading-[1.55] text-stone">
              Team Sync is being built for Lyrix Cloud only. Self-hosted projects keep a single admin login with the project ID and password.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f1eee7] px-3 py-1.5 text-sm text-stone">
              <Minus className="size-4" /> No live presence, roles or shared history
            </p>
          </div>
        </div>
      </section>

      <InDevelopment name="Team Sync" color={slate} />
    </>
  );
}
