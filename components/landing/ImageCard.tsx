import Image from "next/image";

export type Tone = { bg: string; rgb: string; label: string; body: string };

export function ImageCard({
  tone,
  image,
  label,
  title,
  text,
  soon,
  scrim = "top",
  wide,
}: {
  tone: Tone;
  image: string;
  label: string;
  title: string;
  text: string;
  soon?: boolean;
  scrim?: "top" | "left";
  wide?: boolean;
}) {
  const shade = (a: number) => `rgba(${tone.rgb},${a})`;
  const scrimStyle =
    scrim === "top"
      ? { background: `linear-gradient(${shade(0.75)}, ${shade(0.35)} 60%, transparent)`, inset: "0 0 auto", height: "61%" }
      : { background: `linear-gradient(90deg, ${shade(0.93)}, ${shade(0.7)} 55%, transparent)`, inset: "0 auto auto 0", width: wide ? "52%" : "81%", height: wide ? "69%" : "61%" };
  return (
    <article
      className={`relative flex overflow-hidden rounded-[28px] p-11 font-geist max-sm:p-7 ${wide ? "min-h-[520px] gap-8 pb-0 max-md:flex-col md:col-span-2 md:items-start" : "aspect-square flex-col pb-0 max-sm:aspect-auto"}`}
      style={{ background: tone.bg }}
    >
      <Image src={`/images/landing/${image}.webp`} alt="" fill sizes={wide ? "(min-width: 768px) 1200px, 100vw" : "(min-width: 768px) 590px, 100vw"} className="object-cover" />
      <div className="absolute" style={scrimStyle} />
      <div className={`relative ${wide ? "md:max-w-[480px]" : ""}`}>
        <p className="flex items-center gap-2.5 font-mono text-[13px] font-semibold uppercase tracking-[0.14em]" style={{ color: tone.label }}>
          <span className="size-2.5 rounded-[2px]" style={{ background: tone.label }} />
          {label}
          {soon && <span className="rounded-full bg-white/14 px-[9px] py-1 font-geist text-xs font-medium normal-case tracking-normal text-paper">Coming soon</span>}
        </p>
        <h3 className={`mt-4 whitespace-pre-line font-semibold leading-[1.02] tracking-[-0.035em] text-paper ${wide ? "text-[clamp(2rem,3.4vw,2.875rem)]" : "text-[clamp(2rem,3vw,2.6rem)]"}`}>{title}</h3>
        <p className={`mt-4 text-base leading-[1.5] ${wide ? "" : "max-w-[300px]"}`} style={{ color: tone.body }}>{text}</p>
      </div>
      {/* ponytail: empty mockup per design ("add screenshot here") */}
      <div className={`relative rounded-[20px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${wide ? "mt-[126px] h-[350px] w-full max-w-[600px] translate-y-[10px] md:ml-auto max-md:mt-0 max-md:h-56" : "mt-auto h-[56%] translate-y-[40px] max-sm:mt-8 max-sm:h-56"}`} />
    </article>
  );
}
