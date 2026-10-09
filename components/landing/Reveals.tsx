"use client";
import { useEffect } from "react";

// Adds `.in` to .reveal / .reveal-group children as they scroll into view. All motion lives in globals.css.
export function Reveals() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal, .reveal-group > *");
    document.querySelectorAll(".reveal-group").forEach((g) =>
      [...g.children].forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i))),
    );
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
