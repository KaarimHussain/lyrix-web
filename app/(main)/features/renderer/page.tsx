import type { Metadata } from "next";
import { Code2, FileCode2, Zap } from "lucide-react";
import { FeaturePage } from "@/components/landing/FeaturePage";
import { RendererDetails } from "@/components/landing/features/RendererDetails";

export const metadata: Metadata = {
  title: "Renderer",
  description: "Lyrix renders your visual compositions directly inside your Next.js application, as server-rendered React.",
};

export default function RendererPage() {
  return (
    <FeaturePage
      slug="renderer"
      eyebrow="High-performance delivery"
      title={"Server-side,\nnot iframes."}
      text="Skip the bloated iframes. Lyrix renders your visual compositions directly inside your Next.js application for maximum performance and SEO."
      primary={{ label: "Start building", href: "/register" }}
      points={[
        { Icon: Zap, title: "Lightning Fast", text: "App Router friendly and fully compatible with React Server Components, delivering tiny payloads." },
        { Icon: Code2, title: "No Runtime Hacks", text: "Your pages are serialized as clean JSON and rendered using standard React rendering pipelines. No magic, just code." },
        { Icon: FileCode2, title: "Real Next.js Routes", text: "Every page is a route file in your app folder, with its own metadata, so it deploys anywhere your Next.js app does." },
      ]}
    >
      <RendererDetails />
    </FeaturePage>
  );
}
