import type { Metadata } from "next";
import { Code2, Puzzle, Settings2 } from "lucide-react";
import { FeaturePage } from "@/components/landing/FeaturePage";
import { PluginEngineDetails } from "@/components/landing/features/PluginEngineDetails";

export const metadata: Metadata = {
  title: "Plugin Engine",
  description: "Extend Lyrix with plain TypeScript functions. The Plugin Engine is coming soon.",
};

export default function PluginEnginePage() {
  return (
    <FeaturePage
      slug="plugin-engine"
      soon
      eyebrow="Extend anytime, anywhere"
      title={"Extend it with\nplain functions."}
      text="Don't fight restrictive APIs. In Lyrix, creating a plugin to add new blocks, commands, or editing capabilities will be as simple as writing a TypeScript function."
      primary={{ label: "See the roadmap", href: "/roadmap" }}
      points={[
        { Icon: Puzzle, title: "Function-Based Hooks", text: "Tap into Lyrix's lifecycle by exporting hooks. Hook into saving, publishing, or rendering." },
        { Icon: Settings2, title: "Custom Field Types", text: "Need a color picker? A map coordinate selector? Register custom UI fields that your content team can use anywhere." },
        { Icon: Code2, title: "Developer Native", text: "No proprietary DSLs. Use the React and TypeScript knowledge you already have to extend the platform." },
      ]}
    >
      <PluginEngineDetails />
    </FeaturePage>
  );
}
