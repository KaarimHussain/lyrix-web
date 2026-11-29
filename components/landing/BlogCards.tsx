import Link from "next/link";
import { postDate, type BlogCard } from "@/lib/blog";

/** Stable pseudo-random numbers from a string (same post → same artwork). */
function seeded(text: string) {
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return () => {
    hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
    hash = Math.imul(hash ^ (hash >>> 13), 3266489909);
    return ((hash ^= hash >>> 16) >>> 0) / 4294967296;
  };
}

// One colour per card. Hues that stay clean at every shade (muddy yellow-greens left out).
const HUES = [
  { hue: 232, sat: 90 }, // indigo
  { hue: 152, sat: 55 }, // forest green
  { hue: 22, sat: 95 }, // ember orange
  { hue: 276, sat: 80 }, // violet
  { hue: 186, sat: 75 }, // lagoon teal
  { hue: 350, sat: 80 }, // rose
  { hue: 208, sat: 85 }, // ocean blue
  { hue: 322, sat: 70 }, // magenta
  { hue: 38, sat: 90 }, // amber
  { hue: 255, sat: 60 }, // dusk
  { hue: 4, sat: 75 }, // coral red
  { hue: 168, sat: 60 }, // jade
];

const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/**
 * A gradient unique to each post, in a single colour: one hue per card, with shades of it
 * (deep, vivid, pale) arranged differently for every post. Only the shading and layout vary.
 */
function artwork(slug: string) {
  const random = seeded(slug);
  const between = (min: number, max: number) => Math.round(min + random() * (max - min));
  const { hue: baseHue, sat } = HUES[Math.floor(random() * HUES.length)];
  const hue = baseHue + between(-6, 6); // a touch of variation inside the same colour
  const shade = (light: number, saturation = sat) => `hsl(${hue} ${saturation}% ${light}%)`;
  // Opposite corners get the deep and vivid shades, a pale highlight sits between them.
  const corner = random() < 0.5;
  const blobs = [
    // Warm hues (orange/amber) turn brown when dark, so their deepest shade stays brighter.
    { color: baseHue >= 15 && baseHue <= 60 ? shade(between(44, 48), 100) : shade(between(26, 34)), left: between(-25, 5), top: corner ? between(-25, 5) : between(35, 60), size: between(65, 85) },
    { color: shade(between(50, 58)), left: between(40, 65), top: corner ? between(40, 65) : between(-25, 5), size: between(55, 75) },
    { color: shade(between(86, 92), Math.min(100, sat + 10)), left: between(10, 45), top: between(10, 45), size: between(40, 55) },
  ];
  return { background: shade(between(74, 80), sat - 15), angle: between(0, 360), blobs };
}

/** Post cards: the cover image, or the post's own spectral gradient with its tag. */
export function BlogCards({ posts }: { posts: BlogCard[] }) {
  return (
    <div className="reveal-group grid gap-5 md:grid-cols-3">
      {posts.map((post) => {
        const art = artwork(post.slug);
        return (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
            <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[22px]" style={{ background: art.background }}>
              {post.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element -- remote cover from lyrix-cloud
                <img src={post.coverImage} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              ) : (
                <>
                  <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" style={{ rotate: `${art.angle}deg` }}>
                    {art.blobs.map((blob) => (
                      <span
                        key={blob.color}
                        className="absolute rounded-full opacity-95 blur-[50px]"
                        style={{ left: `${blob.left}%`, top: `${blob.top}%`, width: `${blob.size}%`, height: `${blob.size}%`, background: blob.color }}
                      />
                    ))}
                  </span>
                  {/* Fine grain keeps the blur from banding and adds the landing page's print texture */}
                  <span className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
                  <span className="relative px-6 text-center text-[30px] font-medium leading-[1.1] text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.12)]">{post.tag || "Lyrix"}</span>
                </>
              )}
            </div>
            <h3 className="mt-3.5 text-lg font-semibold leading-[1.2] text-ink group-hover:underline">{post.title}</h3>
            <p className="mt-3.5 whitespace-pre text-[13px] text-[#6a665f]">{[post.tag, postDate(post.publishedAt), `${post.readMinutes} min`].filter(Boolean).join("  ·  ")}</p>
          </Link>
        );
      })}
    </div>
  );
}
