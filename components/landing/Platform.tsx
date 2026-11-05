import { ImageCard } from "./ImageCard";
import { PluginMock, StudioMock, TeamMock } from "./mockups";
import { Accent, Pill } from "./ui";

export function Platform() {
  return (
    <section className="px-4 py-[104px] max-sm:py-16">
      <header className="reveal mx-auto max-w-[620px] text-center">
        <Pill>The platform</Pill>
        <h2 className="mt-[18px] font-geist text-[clamp(2.5rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
          Built to <Accent><span className="text-[1.13em]">grow with you.</span></Accent>
        </h2>
        <p className="mt-[18px] font-geist text-[19px] leading-[1.4] text-stone">
          Extend it, share it, and keep everything in one place.
        </p>
      </header>
      <div className="reveal-group mx-auto mt-14 grid max-w-[1200px] gap-5 md:grid-cols-2">
        <ImageCard
          scrim="left"
          image="plugins"
          label="Plugin engine"
          mock={<PluginMock />}
          title={"Extend it with\nplain functions."}
          text="A plugin is one TypeScript file that adds blocks, commands, fields and AI tools. On Lyrix Cloud."
          tone={{ bg: "#120600", rgb: "18,6,0", label: "#ff9a4d", body: "#e6cfbf" }}
        />
        <ImageCard
          scrim="left"
          soon
          image="team"
          label="Team sync"
          mock={<TeamMock />}
          title={"Edit together,\nstay in sync."}
          text="Editors and developers work on the same pages, with changes shared as you go. On Lyrix Cloud."
          tone={{ bg: "#070707", rgb: "7,7,7", label: "#cfcfcf", body: "#cfcfcf" }}
        />
        <ImageCard
          wide
          scrim="left"
          image="studio"
          label="Studio"
          mock={<StudioMock />}
          title={"All your pages and\nblocks in one place."}
          text="Manage every page and reusable block from a single dashboard, ready to edit and publish."
          tone={{ bg: "#120004", rgb: "18,0,4", label: "#ff6b80", body: "#ebc9cf" }}
        />
      </div>
    </section>
  );
}
