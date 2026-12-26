import type { Metadata } from "next";
import { LayoutTemplate, Layers, Move } from "lucide-react";
import { FeaturePage } from "@/components/landing/FeaturePage";
import { VisualEditorDetails } from "@/components/landing/features/VisualEditorDetails";

export const metadata: Metadata = {
  title: "Visual Editor",
  description: "Drag and drop 32 widgets, reusable blocks and version history, with desktop, tablet and mobile views.",
};

export default function VisualEditorPage() {
  return (
    <FeaturePage
      slug="visual-editor"
      eyebrow="Drag & drop interface"
      title="Drag. Drop. Done."
      text="Compose pages visually without losing control over the code. Lyrix's Visual Editor bridges the gap between developers and content creators."
      primary={{ label: "Try the Editor", href: "/register" }}
      points={[
        { Icon: LayoutTemplate, title: "Reusable Blocks", text: "Save a section once and use it on any page. Edit it in one place and every page updates." },
        { Icon: Move, title: "True Drag & Drop", text: "Rearrange sections, adjust layouts, and see changes in real-time, exactly as your users will see them." },
        { Icon: Layers, title: "Nested Composition", text: "Build complex, responsive layouts by nesting blocks within slots, giving you unlimited design flexibility." },
      ]}
    >
      <VisualEditorDetails />
    </FeaturePage>
  );
}
