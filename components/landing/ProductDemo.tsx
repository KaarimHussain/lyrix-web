import Image from "next/image";
import { ProductVideo } from "./ProductVideo";

export function ProductDemo() {
  return (
    <section className="relative overflow-hidden bg-ink px-4 py-[125px] max-sm:py-16">
      <Image src="/images/landing/botanical.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div className="scrub relative mx-auto aspect-video max-w-[1040px] overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.35)] max-sm:rounded-2xl">
        <ProductVideo sound name="product-film" label="Lyrix product tour: sites, pages, the visual editor, shared blocks, Lyrix AI and publishing" />
      </div>
    </section>
  );
}
