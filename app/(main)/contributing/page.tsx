import type { Metadata } from "next";
import { GitPullRequest, Bug, Lightbulb, MessageSquare, ArrowUpRight } from "lucide-react";
import { PageHero, PageShell } from "@/components/landing/PageShell";
import { Accent, Btn } from "@/components/landing/ui";

export const metadata: Metadata = {
    title: "Contributing",
    description: "Help build the future of developer-first CMS tooling.",
};

const tints = ["#f5dde6 #c2517a", "#f5e2d6 #c26a2e", "#ddefe3 #258651", "#dce6f7 #3b5bc4"];

const ways = [
    {
        icon: Bug,
        title: "Report a Bug",
        description: "Found something broken? Open an issue on GitHub with steps to reproduce and we'll get it fixed.",
        href: "https://github.com/KaarimHussain/lyrix-starter/issues/new",
        label: "Open Issue ↗",
    },
    {
        icon: Lightbulb,
        title: "Suggest a Feature",
        description: "Have an idea that would make Lyrix better? Open an issue and tell us about it.",
        href: "https://github.com/KaarimHussain/lyrix-starter/issues/new",
        label: "Suggest It ↗",
    },
    {
        icon: GitPullRequest,
        title: "Submit a PR",
        description: "Fix a bug, add a feature, or improve docs. All pull requests are welcome — big or small.",
        href: "https://github.com/KaarimHussain/lyrix-starter/pulls",
        label: "View Open PRs ↗",
    },
    {
        icon: MessageSquare,
        title: "Improve the Docs",
        description: "Notice a gap in the documentation? Every improvement helps developers get up and running faster.",
        href: "https://github.com/KaarimHussain/lyrix-starter",
        label: "Edit on GitHub ↗",
    },
];

const steps = [
    { step: "01", text: "Fork the repository on GitHub" },
    { step: "02", text: "Clone your fork and create a new branch" },
    { step: "03", text: "Make your changes and commit with a clear message" },
    { step: "04", text: "Push your branch and open a pull request" },
];

export default function ContributingPage() {
    return (
        <PageShell cta={false}>
            <PageHero
                eyebrow="Open Source"
                title="Built by the"
                accent="community."
                text="Lyrix is MIT-licensed and open to contributions from everyone. Whether you write code, fix docs, or report bugs — every bit helps."
            />
            <div className="-mt-6 mb-24 flex justify-center">
                <Btn href="https://github.com/KaarimHussain/lyrix-starter" size="lg">View on GitHub ↗</Btn>
            </div>

            <section className="px-4 pb-24 font-geist">
                <div className="mx-auto max-w-[1000px]">
                    <h2 className="reveal text-[clamp(2.25rem,4.4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
                        Every contribution <Accent><span className="text-[1.13em]">counts.</span></Accent>
                    </h2>
                    <div className="reveal-group mt-10 grid gap-5 sm:grid-cols-2">
                        {ways.map((way, i) => {
                            const [bg, fg] = tints[i].split(" ");
                            return (
                                <a key={way.title} href={way.href} target="_blank" rel="noreferrer" className="group flex flex-col gap-4 rounded-[22px] bg-[#f5f1ea] p-7 transition-colors hover:bg-[#efe9df]">
                                    <span className="grid size-11 place-items-center rounded-[11px]" style={{ background: bg, color: fg }}>
                                        <way.icon className="size-5" />
                                    </span>
                                    <span>
                                        <span className="block text-[19px] font-semibold tracking-[-0.01em] text-ink">{way.title}</span>
                                        <span className="mt-2 block text-[15px] leading-[1.55] text-stone">{way.description}</span>
                                    </span>
                                    <span className="mt-auto flex items-center gap-1 text-sm font-medium text-leaf">
                                        {way.label.replace(" ↗", "")}
                                        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </span>
                                </a>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="px-4 pb-24 font-geist">
                <div className="mx-auto max-w-[1000px]">
                    <h2 className="reveal text-[clamp(2.25rem,4.4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
                        How to submit a <Accent><span className="text-[1.13em]">PR.</span></Accent>
                    </h2>
                    <ol className="reveal-group mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {steps.map((s) => (
                            <li key={s.step} className="rounded-[22px] border border-line bg-cream p-6">
                                <span className="font-mono text-sm font-semibold text-leaf">{s.step}</span>
                                <p className="mt-6 text-[17px] leading-[1.45] text-ink">{s.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="px-4 pb-24 font-geist">
                <div className="reveal mx-auto max-w-[1000px] rounded-[26px] bg-ink px-6 py-16 text-center text-paper">
                    <h2 className="mx-auto max-w-[560px] text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                        Thank you for helping build <Accent className="text-[#5fd99a]">Lyrix.</Accent>
                    </h2>
                    <p className="mx-auto mt-5 max-w-[460px] leading-[1.55] text-[#b9b4aa]">
                        Lyrix exists because developers believe content tooling should be open, code-first, and community-owned. You&apos;re part of that.
                    </p>
                    <div className="mt-8">
                        <Btn href="https://github.com/KaarimHussain/lyrix-starter" tone="inverse">Star the repo ↗</Btn>
                    </div>
                </div>
            </section>
        </PageShell>
    );
}
