import Image from "next/image";

/** The Lyrix mark and wordmark, for light backgrounds. (public/images/Logo.svg is the original, with a white wordmark for dark ones.) */
export default function Logo({ height = 28 }: { height?: number }) {
  return (
    <span className="flex items-center">
      <Image src="/images/Logo-Mark.svg" alt="" width={Math.round((height * 510) / 590)} height={height} unoptimized />
      <Image src="/images/Logo-Wordmark.svg" alt="Lyrix" width={height * 2} height={height} unoptimized />
    </span>
  );
}
