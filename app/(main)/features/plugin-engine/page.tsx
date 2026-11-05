import type { Metadata } from "next";
import { Code2, Puzzle, Settings2 } from "lucide-react";
import { FeaturePage } from "@/components/landing/FeaturePage";
import { PluginEngineDetails } from "@/components/landing/features/PluginEngineDetails";

export const metadata: Metadata = {
  title: "Plugin Engine",
  description: "Extend Lyrix with plain TypeScript functions. Available on Lyrix Cloud.",
};

export default function PluginEnginePage() {
  return (
    <FeaturePage
      slug="plugin-engine"
      cloudOnly
      eyebrow="Extend anytime, anywhere"
      title={"Extend it with\nplain functions."}
      text="Don't fight restrictive APIs. In Lyrix, a plugin that adds new blocks, commands, or editing capabilities is a TypeScript function, published to the Lyrix Plugin Hub."
      primary={{ label: "Try Lyrix Cloud", href: "/register" }}
      points={[
        { Icon: Puzzle, title: "Blocks, Commands, AI Tools", text: "Add blocks, editor commands and AI tools with addBlock(), addCommand() and addAiTool(), and hook into saving or publishing with lyrix.on()." },
        { Icon: Settings2, title: "Custom Field Types", text: "Need a map location or a color with rules? Register field types with their own checks, and the editor draws the controls." },
        { Icon: Code2, title: "Developer Native", text: "No proprietary DSLs. A plugin is one TypeScript file with a setup function, so you can test and version it like the rest of your code." },
      ]}
    >
      <PluginEngineDetails />
    </FeaturePage>
  );
}
