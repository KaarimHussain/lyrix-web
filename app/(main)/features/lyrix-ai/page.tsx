import type { Metadata } from "next";
import { Brain, MessageSquare, Zap } from "lucide-react";
import { FeaturePage } from "@/components/landing/FeaturePage";
import { LyrixAIDetails } from "@/components/landing/features/LyrixAIDetails";

export const metadata: Metadata = {
  title: "Lyrix AI",
  description: "Describe a page and get a starting point built from your own blocks. Lyrix AI is coming soon.",
};

export default function LyrixAIPage() {
  return (
    <FeaturePage
      slug="lyrix-ai"
      soon
      eyebrow="Intelligent content generation"
      title={"Describe it.\nBuild it."}
      text="Stop staring at blank pages. Lyrix AI is being built to help you draft, refine, and translate content right inside the editor, starting from your own blocks."
      primary={{ label: "See the roadmap", href: "/roadmap" }}
      points={[
        { Icon: Zap, title: "Instant Generation", text: "Generate landing page copy, blog posts, or product descriptions from a simple prompt." },
        { Icon: Brain, title: "Context Aware", text: "Lyrix AI will read your existing content to match your brand's tone and style." },
        { Icon: MessageSquare, title: "Inline Editing", text: "Select any text block to rewrite, expand, summarize, or change the tone without leaving the editor." },
      ]}
    >
      <LyrixAIDetails />
    </FeaturePage>
  );
}
