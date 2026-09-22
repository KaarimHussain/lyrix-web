"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Footer() {
    return (
        <footer
            className="relative pt-10 pb-8 overflow-hidden flex flex-col items-center"
            style={{ backgroundColor: "white", color: "oklch(0.2 0.01 85)" }}
        >

            <div className="container-layout relative z-10 w-full flex flex-col items-center">

                {/* Group: Products Row */}
                <div className="flex flex-col w-full px-4 md:px-0 mb-20">
                    <h4 className="text-[11px] font-bold text-foreground/45 uppercase tracking-widest mb-6 text-center">Products</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {[
                            { name: "Lyrix AI", href: "/features/lyrix-ai", color: "from-purple-500/0 via-purple-500/50 to-purple-500/0" },
                            { name: "Visual Editor", href: "/features/visual-editor", color: "from-blue-500/0 via-blue-500/50 to-blue-500/0" },
                            { name: "Renderer", href: "/features/renderer", color: "from-green-500/0 via-green-500/50 to-green-500/0" },
                            { name: "Plugin Engine", href: "/features/plugin-engine", color: "from-orange-500/0 via-orange-500/50 to-orange-500/0" },
                            { name: "Team Sync", href: "/features/team-sync", color: "from-pink-500/0 via-pink-500/50 to-pink-500/0" },
                            { name: "Studio", href: "/features/studio", color: "from-red-500/0 via-red-500/50 to-red-500/0" },
                        ].map((product, idx) => (
                            <motion.div
                                key={product.name}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ duration: 0.35, delay: idx * 0.06 }}
                            >
                                <Link
                                    href={product.href}
                                    className="group relative flex flex-col items-center justify-center p-6 border border-border rounded-2xl bg-muted/30 hover:bg-muted transition-all duration-500 overflow-hidden"
                                >
                                {/* Intense Glow Layer */}
                                <div className={`absolute -bottom-10 left-0 right-0 h-[150%] bg-gradient-to-t ${product.color.replace('50', '50')} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-2xl z-0`} />
                                {/* Base Accent Glow */}
                                <div className={`absolute bottom-0 left-1/4 right-1/4 h-8 bg-gradient-to-t ${product.color.replace('50', '80')} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-md z-0`} />

                                <div className="absolute inset-0 ring-1 ring-inset ring-foreground/0 group-hover:ring-foreground/15 rounded-2xl transition-all duration-500 pointer-events-none z-10" />
                                <span className="relative z-20 text-sm font-medium text-foreground/75 group-hover:text-foreground transition-colors duration-300">
                                    {product.name}
                                </span>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Links Row */}
                <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-24 lg:gap-32 w-full mb-24 text-center md:text-left">

                    {/* Group: Resources */}
                    <motion.div
                        className="flex flex-col items-center md:items-start gap-4"
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.35 }}
                    >
                        <h4 className="text-[11px] font-bold text-foreground/45 uppercase tracking-widest">Resources</h4>
                        <div className="flex flex-col gap-3">
                            <Link href="/changelog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Changelogs</Link>
                            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
                            <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
                        </div>
                    </motion.div>

                    {/* Divider */}
                    <div className="hidden md:block w-px bg-border" />

                    {/* Group: Developers */}
                    <motion.div
                        className="flex flex-col items-center md:items-start gap-4"
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.35, delay: 0.08 }}
                    >
                        <h4 className="text-[11px] font-bold text-foreground/45 uppercase tracking-widest">Developers</h4>
                        <div className="flex flex-col gap-3">
                            <Link href="/roadmap" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Roadmap</Link>
                            <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Docs</Link>
                            <Link href="/github" className="text-sm text-muted-foreground hover:text-foreground transition-colors">GitHub</Link>
                            <Link href="/contributing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contributing</Link>
                        </div>
                    </motion.div>

                    {/* Divider */}
                    <div className="hidden md:block w-px bg-border" />

                    {/* Group: Legal */}
                    <motion.div
                        className="flex flex-col items-center md:items-start gap-4"
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.35, delay: 0.16 }}
                    >
                        <h4 className="text-[11px] font-bold text-foreground/45 uppercase tracking-widest">Legal</h4>
                        <div className="flex flex-col gap-3">
                            <Link href="/mit-license" className="text-sm text-muted-foreground hover:text-foreground transition-colors">MIT License</Link>
                            <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
                            <Link href="/terms-and-services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms and Services</Link>
                        </div>
                    </motion.div>

                </div>

            </div>

            {/* Massive Watermark Wordmark */}
            <div className="relative w-full flex justify-center items-end overflow-hidden mt-4 pt-4 select-none z-0">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "100px" }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="font-sans font-black uppercase tracking-tighter text-foreground/10 leading-[0.75] text-center"
                    style={{ fontSize: "clamp(80px, 20vw, 320px)" }}
                >
                    LYRIX
                </motion.div>
            </div>

            {/* Bottom Meta Bar */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-2 sm:gap-4 mt-8 text-xs text-muted-foreground font-mono tracking-tight text-center">
                <span>&copy; {new Date().getFullYear()} Lyrix. Open-source under MIT.</span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-primary opacity-70 shadow-[0_0_8px_oklch(0.55_0.12_155_/_0.8)]" />
                <span>Built for Next.js</span>
            </div>

        </footer>
    );
}
