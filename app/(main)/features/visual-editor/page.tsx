import type { Metadata } from "next";
import { LayoutTemplate, Layers, Move } from "lucide-react";
import { FeaturePage } from "@/components/landing/FeaturePage";
import { VisualEditorDetails } from "@/components/landing/features/VisualEditorDetails";

export const metadata: Metadata = {
  title: "Visual Editor",
  description: "Compose pages visually without losing control over the code.",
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
        { Icon: LayoutTemplate, title: "Code-First Blocks", text: "Every visual element maps directly to your React components, keeping your codebase clean and predictable." },
        { Icon: Move, title: "True Drag & Drop", text: "Rearrange sections, adjust layouts, and see changes in real-time, exactly as your users will see them." },
        { Icon: Layers, title: "Nested Composition", text: "Build complex, responsive layouts by nesting blocks within slots, giving you unlimited design flexibility." },
      ]}
    >
      <VisualEditorDetails />
    </FeaturePage>
  );
}
