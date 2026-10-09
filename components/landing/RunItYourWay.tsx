import { Accent, Btn, Pill } from "./ui";

const rows = [
  ["Setup", "Minutes, no terminal", "One command: npx create-lyrix-app"],
  ["Hosting", "Managed by Lyrix", "Anywhere Next.js runs"],
  ["Editing", "Invite clients and editors, with permissions", "Admin login with your project ID"],
  ["Content", "Managed workspace and project sync", "Plain files in your repo"],
  ["AI", "Managed Lyrix AI", "Your own model or API key"],
  ["Price", "$10 / month, billed yearly", "Free, MIT licensed"],
];

export function RunItYourWay() {
  return (
    <section className="px-4 py-[104px] max-sm:py-16">
      <header className="reveal mx-auto max-w-[736px] text-center">
        <Pill>Two ways to run Lyrix</Pill>
        <h2 className="mt-[18px] font-geist text-[clamp(2.5rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
          One editor. <Accent><span className="text-[1.13em]">Run it your way.</span></Accent>
        </h2>
        <p className="mt-[18px] font-geist text-[19px] leading-[1.4] text-[#66635d]">
          Self-host it like any Next.js app, or let Lyrix Cloud run it for you.
        </p>
      </header>

      <div className="reveal mx-auto mt-14 max-w-[1100px] overflow-x-auto rounded-[26px] border border-line bg-cream p-2.5">
        <table className="w-full min-w-[640px] border-separate border-spacing-0 font-geist">
          <thead>
            <tr>
              <th className="w-[17%]" />
              <Head title="Lyrix Cloud" sub="For agencies and teams" cloud>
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
