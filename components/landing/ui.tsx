import Link from "next/link";
import type { ReactNode } from "react";

const tones = {
  primary: "bg-leaf text-[#fcfcfc] border-ink [--edge:#181611]",
  secondary: "bg-cream text-ink border-ink [--edge:#181611]",
  inverse: "bg-leaf text-[#fcfcfc] border-paper [--edge:#fdfaf3]",
};

export function Btn({
  href,
  children,
  tone = "primary",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof tones;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizes = { sm: "h-[35px] px-4 text-sm", md: "h-[41px] px-[22px] text-[15px]", lg: "h-[45px] px-7 text-[15px]", xl: "h-12 px-[30px] text-base" };
  return (
    <Link
      href={href}
      className={`${tones[tone]} ${sizes[size]} ${className} inline-flex items-center justify-center rounded-lg border-[1.5px] font-geist font-semibold shadow-[3px_3px_0_var(--edge)] transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--edge)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none`}
    >
      {children}
    </Link>
  );
}

export function Pill({ children, className = "bg-mint text-leaf" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`${className} inline-flex items-center gap-2.5 rounded-full px-5 py-[9px] font-mono text-base font-semibold uppercase tracking-[0.16em] max-sm:text-xs`}>
      <span className="size-[9px] rounded-full bg-current" />
      {children}
    </span>
  );
}

export function Accent({ children, className = "text-leaf" }: { children: ReactNode; className?: string }) {
  return <em className={`${className} font-serif font-normal italic tracking-[-0.01em]`}>{children}</em>;
}
