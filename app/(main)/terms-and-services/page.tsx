import type { Metadata } from "next";
import { LegalPage } from "@/components/landing/LegalPage";

export const metadata: Metadata = {
  title: "Terms and Services",
  description: "The rules and conditions for using Lyrix.",
};

const sections = [
  { title: "Acceptance of Terms", body: "By using Lyrix, you agree to these terms. If you do not agree, do not use the service." },
  { title: "Accounts and Security", body: "You are responsible for account credentials and all activity under your account." },
  { title: "Acceptable Use", body: "You agree not to misuse the service, disrupt operations, or violate applicable laws." },
  { title: "Intellectual Property", body: "Lyrix branding, software, and content are protected by intellectual property laws unless stated otherwise." },
  { title: "Disclaimer of Warranties", body: "The service is provided as-is and as-available without warranties of any kind to the fullest extent allowed by law." },
  { title: "Limitation of Liability", body: "To the extent permitted by law, Lyrix is not liable for indirect, incidental, or consequential damages." },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and"
      accent="services."
      intro="These terms govern your access to and use of Lyrix products, services, and websites."
      updated="April 12, 2026"
      sections={sections}
    />
  );
}
