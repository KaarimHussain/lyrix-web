import Link from "next/link";
import { Watermark } from "./Watermark";

const columns: [string, [string, string][]][] = [
  ["Product", [["Lyrix AI", "/features/lyrix-ai"], ["Visual Editor", "/features/visual-editor"], ["Renderer", "/features/renderer"], ["Plugin Engine", "/features/plugin-engine"], ["Team Sync", "/features/team-sync"], ["Studio", "/features/studio"]]],
  ["Resources", [["Changelog", "/changelog"], ["Pricing", "/pricing"], ["Blog", "/blog"], ["FAQ", "/#faq"], ["Contact", "/contact"]]],
  ["Developers", [["Docs", "/docs"], ["GitHub", "https://github.com/KaarimHussain/lyrix-starter"], ["Roadmap", "/roadmap"], ["Contributing", "/contributing"]]],
  ["Legal", [["MIT License", "/mit-license"], ["Privacy Policy", "/privacy-policy"], ["Terms and Services", "/terms-and-services"], ["Refund Policy", "/refund-policy"]]],
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden px-10 pt-[72px] font-geist max-sm:px-4">
      <div className="mx-auto flex max-w-[1360px] flex-wrap justify-between gap-12">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-[84px] gap-y-10">
          {columns.map(([title, links]) => (
            <div key={title}>
              <h2 className="text-[15px] font-medium text-ink">{title}</h2>
              <ul className="mt-4 space-y-4 text-sm text-stone">
                {links.map(([label, href]) => (
                  <li key={label}><Link href={href} className="hover:text-ink">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="space-y-4 text-[13px] leading-[1.3] text-stone">
          <p>Backed by <span className="font-medium text-ink">Klyron Studio</span></p>
          <p>Open source under the MIT License.</p>
          <p>© {new Date().getFullYear()} Lyrix</p>
        </div>
      </div>
      <Watermark />
    </footer>
  );
}
