import type { Metadata } from "next";
import { History, ShieldCheck, Users } from "lucide-react";
import { FeaturePage } from "@/components/landing/FeaturePage";
import { TeamSyncDetails } from "@/components/landing/features/TeamSyncDetails";

export const metadata: Metadata = {
  title: "Team Sync",
  description: "Edit pages together with presence, history and permissions. Team Sync is coming soon, exclusively on Lyrix Cloud.",
};

export default function TeamSyncPage() {
  return (
    <FeaturePage
      slug="team-sync"
      soon
      cloudOnly
      eyebrow="Collaborate in real time"
      title={"Edit together,\nstay in sync."}
      text="Bring writers, designers, and developers together. Edit pages at the same time, leave comments, and manage who can do what. Team Sync is a Lyrix Cloud feature."
      primary={{ label: "See the roadmap", href: "/roadmap" }}
      points={[
        { Icon: Users, title: "Multiplayer Editing", text: "See who is editing what, with presence indicators and live cursors. No more overwriting each other's work." },
        { Icon: History, title: "Granular History", text: "Every save, publish, and revert is tracked. Roll a page back to a previous version with one click." },
        { Icon: ShieldCheck, title: "Roles & Permissions", text: "Control exactly who can edit content, modify schemas, or push to production." },
      ]}
    >
      <TeamSyncDetails />
    </FeaturePage>
  );
}
