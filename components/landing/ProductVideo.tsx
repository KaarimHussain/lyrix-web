"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * A looping product clip (made in lyrix-visuals/) with its poster; reduced motion shows only the poster.
 * Browsers only autoplay muted, so clips with a voiceover get a sound toggle that restarts from the top.
 */
export function ProductVideo({ name, label, sound }: { name: string; label: string; sound?: boolean }) {
  const poster = `/images/product/${name}-poster.webp`;
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (muted) v.currentTime = 0;
    v.muted = !muted;
    setMuted(!muted);
    void v.play();
  };

  return (
    <>
      <video ref={video} autoPlay muted loop playsInline preload="metadata" poster={poster} aria-label={label} className="size-full object-cover motion-reduce:hidden">
        <source src={`/videos/${name}.webm`} type="video/webm" />
        <source src={`/videos/${name}.mp4`} type="video/mp4" />
      </video>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt={label} className="hidden size-full object-cover motion-reduce:block" />
      {sound && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={!muted}
          className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-black/70 px-4 py-2 font-geist text-sm font-medium text-white backdrop-blur transition-colors hover:bg-black/85 motion-reduce:hidden max-sm:right-2.5 max-sm:bottom-2.5 max-sm:px-3 max-sm:text-xs"
        >
          {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          {muted ? "Play with sound" : "Mute"}
        </button>
      )}
    </>
  );
}
