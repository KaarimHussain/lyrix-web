import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalPage } from "@/components/landing/LegalPage";
import { companyName, supportEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What personal data Lyrix Cloud collects, why, who it is shared with, and how to have it corrected or deleted.",
};

const link = (href: string, text: string) => <a href={href} className="text-leaf underline underline-offset-4">{text}</a>;
const mail = link(`mailto:${supportEmail}`, supportEmail);
const list = (items: ReactNode[]) => <ul className="list-disc space-y-2 pl-5">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;

const sections = [
  { title: "Who we are", body: <>Lyrix and Lyrix Cloud are run by {companyName}, based in Pakistan (&quot;we&quot;, &quot;us&quot;). For anything about your data, email {mail}. This policy covers this website and Lyrix Cloud. If you self-host the open-source version, your data stays on your own server and we don&apos;t receive it.</> },
  {
    title: "What we collect",
    body: list([
      "Account details: your name, email address and password, which we store only as a secure hash. If you sign in with Google, we receive your name, email address and profile picture.",
      "Your content: the sites, pages, blocks, images, plugins and settings you create, and earlier versions of them.",
      "Lyrix AI: the messages, page content and files you send to it, its replies, and how many credits each request used.",
      "Form messages: what visitors enter in the forms on your sites.",
      "Billing: your plan, renewal date and Paddle customer and subscription numbers. Paddle collects your payment details; we never see or store your card number.",
      "Technical data: IP address, browser and request times in server logs, used for security and to fix problems.",
      "Emails you send us.",
    ]),
  },
  {
    title: "How we use it",
    body: list([
      "To provide Lyrix Cloud: sign you in, save your work and run the features you use.",
      "To take payments and manage your plan and credits.",
      "To send service emails, such as sign-up codes, password resets and new form messages.",
      "To answer you, keep the service secure, prevent abuse and fix problems.",
      "To meet our legal duties.",
    ]),
  },
  { title: "Our legal reasons", body: "Where the law asks for one, we rely on our contract with you to provide the service, our legitimate interest in keeping it secure and working, your consent where we ask for it, and our legal obligations." },
  {
    title: "Who we share it with",
    body: (
      <>
        <p className="mb-3">We do not sell personal data. We share only what these services need to do their job:</p>
        {list([
          <>Paddle, our Merchant of Record, for payments, tax, invoices and refunds. See {link("https://www.paddle.com/legal/privacy", "Paddle's privacy policy")}.</>,
          "Google, if you choose to sign in with Google.",
          "OpenRouter and the AI model providers it connects to, which process what you send to Lyrix AI. Plugins you upload are also checked this way.",
          "Our hosting and email providers, which store and deliver data for us.",
          "Authorities, when the law requires it.",
        ])}
        <p className="mt-3">Some of these companies may process data outside your country.</p>
      </>
    ),
  },
  { title: "Cookies", body: "Lyrix Cloud uses cookies that are needed to sign you in and keep you signed in. Paddle may set its own cookies when you open the checkout. We do not use advertising or analytics cookies." },
  { title: "Visitors to sites made with Lyrix", body: "When you fill in a form on a customer's site, that site's owner decides how your data is used, and we store it for them. Contact the site's owner first; if you can't reach them, email us." },
  { title: "How long we keep it", body: "We keep your account and content while your account is open. You can delete sites, images and form messages yourself at any time. When you ask us to close your account, we delete your personal data, except records we must keep by law. Paddle keeps payment records under its own policy." },
  { title: "Security", body: "Connections are encrypted with HTTPS, passwords are hashed, and access to customer data is limited. No online service can promise perfect security, so please use a strong, unique password." },
  { title: "Your rights", body: <>You can ask for a copy of your data, or for us to correct, delete or stop using it, by emailing {mail} from your account&apos;s address. Depending on where you live, you may also have the right to complain to your data protection authority.</> },
  { title: "Changes to this policy", body: "If we make an important change, we will tell you by email or in the dashboard before it takes effect. The date at the top shows the latest version." },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy"
      accent="policy."
      intro="What personal data Lyrix collects, why we need it, who we share it with, and the choices you have."
      updated="December 26, 2026"
      sections={sections}
    />
  );
}
