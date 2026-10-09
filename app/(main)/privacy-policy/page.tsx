import type { Metadata } from "next";
import { LegalPage } from "@/components/landing/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Lyrix collects, uses, and protects your data.",
};

const sections = [
  { title: "Information We Collect", body: "We may collect account details, authentication data, usage data, and support communications." },
  { title: "How We Use Information", body: "We use data to provide the service, secure accounts, improve product quality, and communicate service updates." },
  { title: "Data Sharing", body: "We do not sell personal data. We may share data with infrastructure providers needed to operate Lyrix." },
  { title: "Data Retention", body: "We retain data for as long as needed to provide the service, comply with legal obligations, and resolve disputes." },
  { title: "Your Rights", body: "You can request access, correction, or deletion of personal data by contacting us through official support channels." },
  { title: "Contact", body: "For privacy questions, contact the Lyrix team at your designated support email." },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy"
      accent="policy."
      intro="This Privacy Policy explains how Lyrix handles personal data when you use our website and services."
      updated="April 12, 2026"
      sections={sections}
    />
  );
}
