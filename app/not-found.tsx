import Image from "next/image";
import Link from "next/link";
import { Btn } from "@/components/landing/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-paper font-geist text-ink [zoom:0.85]">
      <header className="px-10 py-6 max-sm:px-4">
        <Link href="/" className="inline-flex items-center" aria-label="Lyrix home">
          <Image src="/images/Logo-Mark.svg" alt="" width={38} height={44} priority unoptimized />
          <Image src="/images/Logo-Wordmark.svg" alt="" width={88} height={44} priority unoptimized />
        </Link>
      </header>

      <main className="rise flex flex-1 flex-col items-center justify-center px-4 pb-24 text-center">
        <p className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-stone">
          <span className="size-[7px] rounded-full bg-[#e5485f]" />
          Error 404
        </p>
        <h1 className="mt-7 text-[clamp(3rem,7vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.06em]">
          Page <em className="font-serif text-[1.18em] font-normal italic tracking-[-0.01em] text-leaf">not found.</em>
        </h1>
        <p className="mx-auto mt-7 max-w-[520px] text-xl leading-[1.4] text-stone">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="mt-10 w-full max-w-[560px] overflow-hidden rounded-[20px] bg-ink text-left shadow-[0_30px_80px_-30px_rgba(24,22,17,0.5)]">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
            <span className="size-2.5 rounded-full bg-[#e5857a]" />
            <span className="size-2.5 rounded-full bg-[#e8c06a]" />
            <span className="size-2.5 rounded-full bg-[#7cc48e]" />
            <span className="ml-3 font-mono text-xs text-[#9a958c]">lyrix-router</span>
          </div>
          <div className="p-5 font-mono text-sm leading-[1.7]">
            <p className="text-[#b9b4aa]">
              <span className="mr-2 text-[#5fd99a]">$</span>resolve-route
            </p>
            <p className="mt-2 text-[#ff8a8a]">
              ✕ No page matches this path. Check the URL, or head back home.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Btn href="/" size="lg">Back to home</Btn>
          <Btn href="/docs" size="lg" tone="secondary">Read the docs</Btn>
        </div>
      </main>
    </div>
  );
}
