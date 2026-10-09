import { Accent } from "./ui";

// ponytail: design placeholders, swap in real quotes + avatars before launch
const quotes = [
  { name: "Founder name", role: "Founder", quote: "Replace with a real quote from a founder: two or three sentences on what Lyrix helped them ship faster." },
  { name: "Developer name", role: "Developer", quote: "Replace with a real quote from a developer: what they like about the blocks, the renderer or the code ownership." },
  { name: "Agency name", role: "Agency owner", quote: "Replace with a real quote from an agency: how Lyrix changed the way they hand sites over to clients." },
];

export function Testimonials() {
  return (
    <section className="px-4 py-[104px] font-geist max-sm:py-16">
      <div className="mx-auto max-w-[1160px]">
        <h2 className="reveal text-[clamp(2.25rem,4.4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
          See what people are <Accent><span className="text-[1.13em]">saying.</span></Accent>
        </h2>
        <p className="mt-3.5 text-lg leading-[1.4] text-stone">Founders, developers and agencies building with Lyrix.</p>
        <div className="reveal-group mt-11 grid gap-5 md:grid-cols-3">
          {quotes.map((q) => (
            <figure key={q.role} className="flex min-h-[330px] flex-col justify-between gap-10 rounded-[22px] bg-[#f5f1ea] p-7">
              <figcaption className="flex items-center gap-3.5">
                <span className="size-[46px] rounded-full bg-[#e3ded3]" />
                <span>
                  <span className="block font-semibold leading-[1.1] text-ink">{q.name}</span>
                  <span className="mt-1.5 block text-sm leading-[1.1] text-stone">{q.role}</span>
                </span>
              </figcaption>
              <blockquote className="text-[17px] leading-[1.5] text-ink">{q.quote}</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
