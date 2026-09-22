"use client";

import { motion } from "framer-motion";

const faqs = [
    {
        question: "What is included in the open-source version?",
        answer: "The GitHub starter includes the visual editor, block registry, native renderer, local content storage, and Lyrix AI through a local/custom model or a provider API key you bring yourself.",
    },
    {
        question: "What does the Cloud subscription add?",
        answer: "Lyrix Cloud is the paid, managed workspace. It adds cloud projects, team collaboration and permissions, activity history, project sync, and support around the open-source foundation.",
    },
    {
        question: "Can I use my own AI provider?",
        answer: "Yes. The open-source workflow is designed for a local or custom model and for bring-your-own API keys. You choose the model provider and retain control of its credentials and usage.",
    },
    {
        question: "Can I start open source and move to Cloud later?",
        answer: "Yes. Start self-hosted when you need full local control, then choose Cloud when a managed team workspace and cloud-only services become valuable to your workflow.",
    },
];

export function PricingFaq() {
    return (
        <section className="relative py-24 md:py-32 bg-muted/30 border-t border-border">
            {/* Subtle Noise for texture */}
            <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />

            <div className="container-layout relative z-10 max-w-4xl mx-auto">
                <div className="flex flex-col items-center mb-16 text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4"
                    >
                        01 / FAQ
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground"
                    >
                        Questions?
                    </motion.h2>
                </div>

                <div className="flex flex-col gap-8 md:gap-12">
                    {faqs.map((faq, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 * i }}
                            className="flex flex-col md:flex-row gap-4 md:gap-8 group"
                        >
                            <h3 className="md:w-1/2 font-sans font-bold text-lg md:text-xl text-foreground leading-snug group-hover:text-primary transition-colors">
                                {faq.question}
                            </h3>
                            <p className="md:w-1/2 font-sans text-muted-foreground leading-relaxed text-sm md:text-base">
                                {faq.answer}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
