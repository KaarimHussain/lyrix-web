import type { Metadata } from "next";
import { Boxes, FileText, KeyRound } from "lucide-react";
import { FeaturePage } from "@/components/landing/FeaturePage";
import { CloudFeatures } from "@/components/landing/CloudFeatures";
import { StudioDetails } from "@/components/landing/features/StudioDetails";

export const metadata: Metadata = {
  title: "Studio",
  description: "The Lyrix dashboard: sites, pages, theme, forms, SEO, plugins and Lyrix AI in one place.",
};

export default function StudioPage() {
  return (
    <FeaturePage
      slug="studio"
      eyebrow="Your project dashboard"
      title={"All your pages\nand blocks,\nin one place."}
      text="On Lyrix Cloud, Studio brings your sites, pages, theme, forms, SEO, plugins and Lyrix AI into one dashboard. Self-hosted projects get a simpler version."
      primary={{ label: "Start building", href: "/register" }}
      points={[
        { Icon: FileText, title: "Every page, listed", text: "Create a page from a name, open it in the visual editor, or delete it when it's done." },
        { Icon: Boxes, title: "Reusable blocks", text: "Build a section once as a block, edit it in its own block editor, and use it across pages." },
        { Icon: KeyRound, title: "Signed-in access", text: "Use Google or email on Lyrix Cloud. Self-hosted, Studio lives at /lx-admin and opens with your project ID and password." },
      ]}
    >
      <CloudFeatures />
      <StudioDetails />
    </FeaturePage>
  );
}
