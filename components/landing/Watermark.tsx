"use client";
import type { PointerEvent } from "react";

// Giant footer wordmark: letters rise in on scroll, a green spotlight follows the cursor,
// and each letter lifts under the pointer.
export function Watermark() {
  // Each letter clips its own gradient (a parent clip loses letters once they transform),
  // so the spotlight is positioned per letter. Divide by the CSS zoom on <main>.
  const track = (e: PointerEvent<HTMLParagraphElement>) => {
    const p = e.currentTarget;
    const zoom = p.getBoundingClientRect().width / p.offsetWidth || 1;
    for (const outer of p.children) {
      const letter = outer.firstElementChild as HTMLElement;
      const r = outer.getBoundingClientRect();
      letter.style.setProperty("--x", `${(e.clientX - r.left) / zoom}px`);
      letter.style.setProperty("--y", `${(e.clientY - r.top) / zoom}px`);
    }
  };
  return (
    <p
      aria-hidden
      onPointerMove={track}
      className="watermark reveal-group mt-12 -mb-[0.32em] flex select-none justify-center text-[clamp(10rem,39vw,35rem)] font-semibold leading-none tracking-[-0.06em]"
    >
      {"lyrix".split("").map((ch, i) => (
        <span key={i}>
          <span>{ch}</span>
        </span>
      ))}
    </p>
  );
}
