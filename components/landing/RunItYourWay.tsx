import { Accent, Btn, Pill } from "./ui";

const rows = [
  ["Setup", "Minutes, no terminal", "One command: npx create-lyrix-app"],
  ["Hosting", "Editor and content hosted by Lyrix; public site hosting coming soon", "Anywhere Next.js runs"],
  ["Editing", "Sign in with Google or email", "Editor at /lx-admin (sign-in is being updated)"],
  ["Content", "Saved for you, with version history", "Plain files in your repo"],
  ["AI", "Managed Lyrix AI", "Not included yet"],
  ["Team Sync", "Live collaboration, roles and history (coming soon)", "Not available"],
  ["Price", "Free, or Pro at $19 / month or $180 / year", "Free, MIT licensed"],
];

export function RunItYourWay() {
  return (
    <section className="px-4 py-[104px] max-sm:py-16">
      <header className="reveal mx-auto max-w-[736px] text-center">
        <Pill>Two ways to run Lyrix</Pill>
        <h2 className="mt-[18px] font-geist text-[clamp(2.5rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
          One editor. <Accent className="text-leaf max-md:block"><span className="text-[1.13em]">Run it your way.</span></Accent>
        </h2>
        <p className="mt-[18px] font-geist text-[19px] leading-[1.4] text-[#66635d]">
          Self-host it like any Next.js app, or let Lyrix Cloud run it for you.
        </p>
      </header>

      <div className="reveal mx-auto mt-14 max-w-[1100px] rounded-[26px] max-md:hidden border border-line bg-cream p-2.5">
        <table className="w-full border-separate border-spacing-0 font-geist">
          <thead>
            <tr>
              <th className="w-[17%]" />
              <Head title="Lyrix Cloud" sub="For anyone who wants it managed" cloud>
                <Btn href="/register">Start with Cloud</Btn>
              </Head>
              <Head title="Self-hosted" sub="For developers">
                <Btn href="https://github.com/KaarimHussain/lyrix-starter" tone="secondary">View on GitHub</Btn>
              </Head>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, cloud, self], i) => {
              const last = i === rows.length - 1;
              const cell = `border-t border-line px-9 py-[22px] text-base leading-[1.35] text-ink ${last ? "font-semibold" : ""}`;
              return (
                <tr key={label}>
                  <th scope="row" className="border-t border-line px-3 py-[22px] text-left text-[15px] font-medium text-stone">{label}</th>
                  <td className={`${cell} bg-[#e7f1ea] ${last ? "rounded-b-[20px]" : ""}`}>{cloud}</td>
                  <td className={cell}>{self}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="reveal-group mx-auto mt-10 grid max-w-[560px] gap-4 font-geist md:hidden">
        <PlanCard title="Lyrix Cloud" sub="For anyone who wants it managed" col={1} className="bg-[#e7f1ea]">
          <Btn href="/register" className="w-full">Start with Cloud</Btn>
        </PlanCard>
        <PlanCard title="Self-hosted" sub="For developers" col={2} className="border border-line bg-cream">
          <Btn href="https://github.com/KaarimHussain/lyrix-starter" tone="secondary" className="w-full">View on GitHub</Btn>
        </PlanCard>
      </div>
    </section>
  );
}

function Head({ title, sub, cloud, children }: { title: string; sub: string; cloud?: boolean; children: React.ReactNode }) {
  return (
    <th scope="col" className={`w-[41.5%] px-9 pt-[30px] pb-[30px] text-left align-top ${cloud ? "rounded-t-[20px] bg-[#e7f1ea]" : ""}`}>
      <span className="block text-[26px] font-semibold leading-[1.05] tracking-[-0.02em] text-ink">{title}</span>
      <span className="mt-3 mb-3 block text-sm font-normal text-stone">{sub}</span>
      {children}
    </th>
  );
}

function PlanCard({ title, sub, col, className, children }: { title: string; sub: string; col: 1 | 2; className: string; children: React.ReactNode }) {
  return (
    <div className={`${className} rounded-[22px] p-6`}>
      <h3 className="text-[26px] font-semibold leading-[1.05] tracking-[-0.02em] text-ink">{title}</h3>
      <p className="mt-2 text-sm text-stone">{sub}</p>
      <div className="mt-5">{children}</div>
      <dl className="mt-5 divide-y divide-line border-t border-line">
        {rows.map((row, i) => (
          <div key={row[0]} className="py-3.5">
            <dt className="font-mono text-xs uppercase tracking-[0.08em] text-stone">{row[0]}</dt>
            <dd className={`mt-2 text-[15px] leading-[1.35] text-ink ${i === rows.length - 1 ? "font-semibold" : ""}`}>{row[col]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
