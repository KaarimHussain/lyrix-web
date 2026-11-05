import type { Metadata } from "next";
import { Brain, MessageSquare, Zap } from "lucide-react";
import { FeaturePage } from "@/components/landing/FeaturePage";
import { LyrixAIDetails } from "@/components/landing/features/LyrixAIDetails";

export const metadata: Metadata = {
  title: "Lyrix AI",
  description: "Describe a page and Lyrix AI builds it from your own widgets, blocks and theme. Available on Lyrix Cloud.",
};

export default function LyrixAIPage() {
  return (
    <FeaturePage
      slug="lyrix-ai"
      cloudOnly
      eyebrow="Intelligent content generation"
      title={"Describe it.\nBuild it."}
      text="Stop staring at blank pages. Tell Lyrix AI what you want and it builds and edits your pages right inside your site, using your own widgets, blocks and theme."
      primary={{ label: "Try Lyrix Cloud", href: "/register" }}
      points={[
        { Icon: Zap, title: "Whole Pages", text: "Ask for a page and the agent lays it out, writes the copy and saves it as a draft you can review." },
        { Icon: Brain, title: "Context Aware", text: "Lyrix AI reads your existing pages and theme, so new work matches your site's tone and style." },
        { Icon: MessageSquare, title: "Inline Editing", text: "Use Ask AI on any element to rewrite, shorten or change the tone of its text without leaving the editor." },
      ]}
    >
      <LyrixAIDetails />
    </FeaturePage>
  );
}
