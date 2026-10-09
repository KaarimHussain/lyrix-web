import Link from "next/link";
import { Accent } from "./ui";

type Blob = [left: string, top: string, size: string, color: string];

// ponytail: no blog route yet, so cards aren't links; wire hrefs when posts exist
const articles: { title: string; meta: string; tag: string; bg: string; blobs: Blob[] }[] = [
  { title: "Introducing the Visual Editor", meta: "Product  ·  3 min", tag: "Visual Editor", bg: "#cfc8ff", blobs: [["-16%", "43%", "80%", "#1e3bff"], ["11%", "-19%", "64%", "#f2c4ee"], ["54%", "54%", "54%", "#5b6bff"]] },
  { title: "Building your first block", meta: "Guide  ·  5 min", tag: "Blocks", bg: "#c2d6c9", blobs: [["43%", "-11%", "70%", "#2e7a55"], ["-13%", "54%", "75%", "#0f3d28"], ["16%", "16%", "46%", "#e6f2ea"]] },
  { title: "Why we render natively", meta: "Engineering  ·  4 min", tag: "Renderer", bg: "#f0c896", blobs: [["-11%", "-8%", "70%", "#ff7a1a"], ["45%", "51%", "64%", "#c2410c"], ["40%", "11%", "48%", "#ffe2b8"]] },
];

export function Blog() {
  return (
    <section className="px-4 py-24 font-geist max-sm:py-16">
      <div className="mx-auto max-w-[1160px]">
        <div className="reveal flex items-end justify-between gap-4">
          <h2 className="text-[clamp(2.25rem,3.8vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
            Latest <Accent><span className="text-[1.13em]">articles.</span></Accent>
          </h2>
          <Link href="/changelog" className="text-[15px] font-medium text-stone hover:text-ink">See all <span className="ml-1.5">→</span></Link>
        </div>
        <div className="reveal-group mt-9 grid gap-5 md:grid-cols-3">
          {articles.map((a) => (
            <article key={a.title}>
              <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[22px]" style={{ background: a.bg }}>
                {a.blobs.map(([left, top, size, color]) => (
                  <span key={color} className="absolute rounded-full opacity-95 blur-[50px]" style={{ left, top, width: size, height: size, background: color }} />
                ))}
                <span className="relative text-[30px] font-medium leading-[1.1] text-white">{a.tag}</span>
              </div>
              <h3 className="mt-3.5 text-lg font-semibold leading-[1.2] text-ink">{a.title}</h3>
              <p className="mt-3.5 whitespace-pre text-[13px] text-[#6a665f]">{a.meta}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
