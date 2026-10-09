import Link from "next/link";
import type { ReactNode } from "react";

const tones = {
  primary: "bg-leaf text-[#fcfcfc]",
  secondary: "bg-cream text-ink",
};

export function Btn({
  href,
  children,
  tone = "primary",
  size = "md",
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof tones;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = { sm: "h-[35px] px-4 text-sm", md: "h-[41px] px-[22px] text-[15px]", lg: "h-[45px] px-7 text-[15px]" };
  return (
    <Link
      href={href}
      className={`${tones[tone]} ${sizes[size]} inline-flex items-center justify-center rounded-lg border-[1.5px] border-ink font-geist font-semibold shadow-[3px_3px_0_#181611] transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_#181611] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none`}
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
