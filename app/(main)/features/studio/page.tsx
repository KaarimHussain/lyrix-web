import type { Metadata } from "next";
import { Boxes, FileText, KeyRound } from "lucide-react";
import { FeaturePage } from "@/components/landing/FeaturePage";
import { StudioDetails } from "@/components/landing/features/StudioDetails";

export const metadata: Metadata = {
  title: "Studio",
  description: "Manage every page and reusable block from a single dashboard, ready to edit and publish.",
};

export default function StudioPage() {
  return (
    <FeaturePage
      slug="studio"
      eyebrow="Your project dashboard"
      title={"All your pages\nand blocks,\nin one place."}
      text="Manage every page and reusable block from a single dashboard, ready to edit and publish."
      primary={{ label: "Start building", href: "/register" }}
      points={[
        { Icon: FileText, title: "Every page, listed", text: "Create a page from a name, open it in the visual editor, or delete it when it's done." },
        { Icon: Boxes, title: "Reusable blocks", text: "Build a section once as a block, edit it in its own block editor, and use it across pages." },
        { Icon: KeyRound, title: "Signed-in access", text: "Studio lives at /lx-admin in your project and opens with your project ID and password." },
      ]}
    >
      <StudioDetails />
    </FeaturePage>
  );
}
