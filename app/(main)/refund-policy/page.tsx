import type { Metadata } from "next";
import { LegalPage } from "@/components/landing/LegalPage";
import { companyName, supportEmail as EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy",
  description: "How to cancel a Lyrix Cloud subscription and request a refund.",
  alternates: { canonical: "/refund-policy" },
};


const sections = [
  {
    title: "Who handles payments",
    body: (
      <>
        Lyrix Cloud is sold by {companyName}. Our order process is conducted by our online reseller Paddle.com, which is the Merchant of Record for all
        orders. Paddle handles payments, invoices, sales tax and refunds on our behalf.
      </>
    ),
  },
  {
    title: "Cancelling a subscription",
    body: "You can cancel Lyrix Cloud Pro at any time from Settings → Plan in your dashboard, or by emailing us. Cancelling stops future renewals. You keep Pro, and its monthly AI credits, until the end of the period you already paid for; then your account returns to the free plan. Your sites and content are not deleted when you cancel.",
  },
  {
    title: "Refunds on subscriptions",
    body: "If you are not happy with Lyrix Cloud Pro, you can request a full refund within 14 days of your first payment, or within 14 days of a renewal charge. After 14 days, payments are non-refundable, but you can still cancel so you are not charged again.",
  },
  {
    title: "Refunds on AI credit top-ups",
    body: "AI credit top-ups (400 credits for $5) can be refunded within 14 days of purchase if none of the pack's credits have been used. Credits that have been used are not refundable.",
  },
  {
    title: "How to request a refund",
    body: (
      <>
        Email <a href={`mailto:${EMAIL}`} className="text-leaf underline underline-offset-4">{EMAIL}</a> with the email address on your account and your
        order number (it&apos;s on the receipt Paddle emailed you). You can also contact Paddle directly through the link on that receipt. Approved refunds are
        returned to the original payment method; how long they take to appear depends on your bank or card provider.
      </>
    ),
  },
  {
    title: "Your statutory rights",
    body: "This policy does not limit any rights you have under the consumer laws of your country.",
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refunds and"
      accent="cancellation."
      intro="How to cancel Lyrix Cloud and get your money back if it isn't right for you."
      updated="November 30, 2026"
      sections={sections}
    />
  );
}
