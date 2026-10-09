import Image from "next/image";

export function BackedBy() {
  return (
    <section className="reveal flex flex-col items-center gap-3.5 py-8">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-stone">Backed by Klyron Studio</p>
      <Image src="/images/landing/klyron.webp" alt="Klyron" width={190} height={72} className="h-[72px] w-auto" />
    </section>
  );
}
