import { ImageCard } from "./ImageCard";
import { BlocksMock, EditorMock, RenderMock, RepoMock } from "./mockups";
import { Accent, Pill } from "./ui";

const themes = {
  blue: { bg: "#02030f", rgb: "2,3,15", label: "#7c93ff", body: "#c8d0f0" },
  green: { bg: "#031109", rgb: "3,17,9", label: "#5fd99a", body: "#d2e2d8" },
};

const cards = [
  { theme: "blue", image: "editor", mock: <EditorMock />, label: "Visual editor", title: "Drag. Drop.\nDone.", text: "Compose full pages from ready-made widgets — heroes, feature grids, tabs, testimonials and more — on a live canvas." },
  { theme: "blue", image: "blocks", mock: <BlocksMock />, label: "Reusable blocks", title: "Build it once.\nUse it anywhere.", text: "Save a section as a block and drop it on any page. Edit it in one place and every page updates." },
  { theme: "green", image: "rendering", mock: <RenderMock />, label: "Native rendering", title: "Server-side,\nnot iframes.", text: "Pages are JSON that Lyrix turns into real React on the server. Fast to load, friendly to search." },
  { theme: "green", image: "lockin", mock: <RepoMock />, label: "No lock-in", title: "Your code.\nYour content.", text: "Self-host Lyrix and your pages and blocks are plain files in your repo. Review them in git and take them anywhere." },
] as const;

export function Features() {
  return (
    <section className="px-4 pt-5 pb-5">
      <header className="reveal mx-auto max-w-[800px] text-center">
        <Pill>The editor</Pill>
        <h2 className="mt-[18px] font-geist text-[clamp(2.5rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
          Build visually, <Accent><span className="text-[1.13em]">render natively.</span></Accent>
        </h2>
        <p className="mt-[18px] font-geist text-[19px] leading-[1.4] text-stone">
          Drag-and-drop pages on top, real React and Next.js underneath.
        </p>
      </header>
      <div className="reveal-group mx-auto mt-14 grid max-w-[1200px] gap-5 md:grid-cols-2">
        {cards.map(({ theme, ...card }) => <ImageCard key={card.label} tone={themes[theme]} {...card} />)}
      </div>
    </section>
  );
}
