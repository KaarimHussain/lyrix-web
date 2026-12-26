import type { Metadata } from "next";
import { LegalPage } from "@/components/landing/LegalPage";
import { companyName, supportEmail as EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Services",
  description: "The terms for using Lyrix and Lyrix Cloud, including plans, billing and cancellation.",
};

const link = (href: string, text: string) => <a href={href} className="text-leaf underline underline-offset-4">{text}</a>;

const sections = [
  {
    title: "Who we are",
    body: <>Lyrix and Lyrix Cloud are provided by {companyName}, based in Pakistan (&quot;we&quot;, &quot;us&quot;). You can reach us at {link(`mailto:${EMAIL}`, EMAIL)}.</>,
  },
  { title: "Acceptance of terms", body: "By creating an account or using Lyrix, you agree to these terms. If you do not agree, do not use the service." },
  {
    title: "The service",
    body: "Lyrix is a visual website builder. Lyrix Cloud is the hosted version: you build and edit websites in a drag-and-drop editor, with reusable blocks, version history, themes, forms, SEO tools, plugins and Lyrix AI, an assistant that drafts pages and copy. Sites you publish are hosted by us at an address under uselyrix.com or, on the Pro plan, at a domain you already own. You are responsible for registering, renewing and having the right to use that domain. Features marked coming soon on our website are not part of the service until we release them. The self-hosted Lyrix starter is open source under the MIT License and is not covered by the payment terms below.",
  },
  { title: "Accounts and security", body: "You must give accurate details when you sign up and keep your login secure. You are responsible for all activity under your account. Tell us straight away if you think your account has been accessed without permission." },
  {
    title: "Plans and pricing",
    body: "Lyrix Cloud has a free plan and a paid Pro plan. Pro costs $19 per month billed monthly, or $180 per year billed yearly ($15 per month). The free plan includes one site. Pro includes everything in the free plan, plus more sites, connecting your own domain and 1,000 Lyrix AI credits each month; the free plan includes 20. If Pro ends, your sites stay online at their uselyrix.com addresses and your own domains forward to them, but you can’t create another site while you have one or more. Extra AI credits are sold as one-off top-ups of 400 credits for $5. Prices are in US dollars; sales tax or VAT is added where required. We will give you notice before any price change affects your subscription.",
  },
  {
    title: "Payments and our reseller",
    body: (
      <>
        Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all
        customer service inquiries and handles returns. Paddle&apos;s {link("https://www.paddle.com/legal/checkout-buyer-terms", "buyer terms")} also apply to your purchase.
      </>
    ),
  },
  {
    title: "Renewal and cancellation",
    body: <>Subscriptions renew automatically at the end of each billing period until cancelled. You can cancel at any time from Settings → Plan; you keep Pro until the end of the period you paid for. Refunds are covered in our {link("/refund-policy", "Refund and cancellation policy")}.</>,
  },
  {
    title: "AI credits",
    body: "Lyrix AI uses credits for each request. Monthly plan credits reset each month and do not carry over; top-up credits do not expire while your account is open. Credits have no cash value and cannot be transferred. AI output can be wrong: review what it writes before you publish.",
  },
  {
    title: "Your content",
    body: "You own the sites, text and images you create or upload. You give us permission to store, process and display that content only as needed to run the service for you. You must have the rights to anything you upload, and you are responsible for what your sites publish.",
  },
  {
    title: "Acceptable use",
    body: "Do not use Lyrix to break the law, infringe others' rights, send spam, host malware or phishing pages, publish harmful or abusive content, or interfere with the service or other users. Plugins you publish to the Plugin Hub must follow the same rules and pass our review.",
  },
  { title: "Suspension and termination", body: "We may suspend or close accounts that break these terms, and take their sites offline. You can stop using Lyrix and close your account at any time by contacting us." },
  { title: "Intellectual property", body: "The Lyrix name, branding, website and Lyrix Cloud software belong to the company named above, except the open-source parts released under their own licences." },
  { title: "Disclaimer of warranties", body: "The service is provided as-is and as-available, without warranties of any kind, to the fullest extent allowed by law." },
  { title: "Limitation of liability", body: "To the extent permitted by law, we are not liable for indirect, incidental or consequential damages, and our total liability is limited to the amount you paid us in the 12 months before the claim." },
  { title: "Governing law", body: "These terms are governed by the laws of Pakistan. This does not take away any protection you have under the consumer laws of the country you live in." },
  { title: "Changes to these terms", body: "We may update these terms. If a change is significant, we will tell you by email or in the dashboard before it takes effect. Continuing to use Lyrix after that means you accept the new terms." },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and"
      accent="services."
      intro="These terms govern your access to and use of Lyrix and Lyrix Cloud, including plans, billing and cancellation."
      updated="December 26, 2026"
      sections={sections}
    />
  );
}
