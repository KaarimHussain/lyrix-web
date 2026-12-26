import type { Metadata } from "next";
import { LegalPage } from "@/components/landing/LegalPage";
import { companyName, supportEmail as EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Lyrix team for support, billing or privacy questions.",
  alternates: { canonical: "/contact" },
};

const mail = <a href={`mailto:${EMAIL}`} className="text-leaf underline underline-offset-4">{EMAIL}</a>;

const sections = [
  { title: "Support", body: <>Questions about Lyrix Cloud, your sites or the editor: email {mail}. We aim to reply within two business days.</> },
  {
    title: "Billing and refunds",
    body: (
      <>
        Email {mail} with your account email and order number. Payments are handled by Paddle, our Merchant of Record, so you can also reach Paddle through
        the link on your receipt. See the <a href="/refund-policy" className="text-leaf underline underline-offset-4">Refund policy</a>.
      </>
    ),
  },
  { title: "Privacy", body: <>To access, correct or delete your personal data, email {mail}. See the <a href="/privacy-policy" className="text-leaf underline underline-offset-4">Privacy policy</a>.</> },
  {
    title: "Self-hosted Lyrix",
    body: (
      <>
        Bugs and questions about the open-source starter go on{" "}
        <a href="https://github.com/KaarimHussain/lyrix-starter/issues" className="text-leaf underline underline-offset-4">GitHub issues</a>.
      </>
    ),
  },
  { title: "Company", body: <>Lyrix and Lyrix Cloud are made and sold by {companyName}, based in Pakistan.</> },
];

export default function ContactPage() {
  return <LegalPage title="Get in" accent="touch." intro="Real people read every message. Here's the quickest way to reach us." sections={sections} />;
}
