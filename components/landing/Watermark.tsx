// Giant footer wordmark: letters rise in on scroll; each lifts and takes a feature colour on hover.
// Colours: Visual Editor, Lyrix AI, Renderer, Plugin Engine, Studio.
const tints = ["#4f6bff", "#8200db", "#258651", "#ff7a1a", "#e5485f"];

export function Watermark() {
  return (
    <p
      aria-hidden
      className="watermark reveal-group mt-12 -mb-[0.32em] flex select-none justify-center text-[clamp(10rem,39vw,35rem)] font-semibold leading-none tracking-[-0.06em]"
    >
      {"lyrix".split("").map((ch, i) => (
        <span key={i}>
          <span style={{ "--tint": tints[i] } as React.CSSProperties}>{ch}</span>
        </span>
      ))}
    </p>
  );
}
