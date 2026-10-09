import Image from "next/image";

export function ProductDemo() {
  return (
    <section className="relative overflow-hidden bg-ink px-4 py-[125px] max-sm:py-16">
      <Image src="/images/landing/botanical.webp" alt="" fill sizes="100vw" className="object-cover" />
      {/* ponytail: empty frame per design; drop the product video/screenshot in here when it exists */}
      <div className="scrub relative mx-auto aspect-[1040/560] max-w-[1040px] rounded-[28px] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.35)] max-sm:rounded-2xl" />
    </section>
  );
}
