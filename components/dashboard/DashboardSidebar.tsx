"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Blocks, BookOpen, Layers, LogOut, Menu, Settings, X } from "lucide-react";
import { signOut } from "next-auth/react";
import Logo from "@/components/logo";

export type SidebarUser = {
    name: string;
    email?: string;
    plan: string;
    avatar: string;
};

const sidebarLinks = [
    { href: "/dashboard", label: "Projects", icon: Layers, exact: true },
    { href: "/dashboard/plugins", label: "Plugins", icon: Blocks },
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

function isActivePath(pathname: string, href: string, exact?: boolean) {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
}

export function DashboardSidebar({
    user,
    showSignOut = true,
}: {
    user: SidebarUser;
    showSignOut?: boolean;
}) {
    const pathname = usePathname();
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    useEffect(() => {
        setIsMobileOpen(false);
    }, [pathname]);

    return (
        <>
            <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                className="fixed bottom-4 left-4 z-40 inline-flex h-11 items-center gap-2 rounded-lg border-2 border-foreground bg-background px-4 text-sm font-bold text-foreground shadow-[0_4px_0_0_var(--color-foreground)] transition-all duration-100 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_6px_0_0_var(--color-foreground)] active:translate-y-1 active:shadow-[0_0px_0_0_var(--color-foreground)] md:hidden"
                aria-label="Open dashboard menu"
                aria-expanded={isMobileOpen}
            >
                <Menu className="h-4 w-4" aria-hidden="true" />
                Menu
            </button>

            {isMobileOpen && (
                <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Dashboard menu">
                    <button
                        type="button"
                        className="absolute inset-0 bg-foreground/30"
                        onClick={() => setIsMobileOpen(false)}
                        aria-label="Close dashboard menu"
                    />

                    <aside className="absolute inset-y-0 left-0 flex w-[min(20rem,calc(100vw-2rem))] flex-col border-r border-border bg-background shadow-2xl">
                        <div className="flex h-16 items-center justify-between border-b border-border px-5">
                            <Link href="/" aria-label="Go to homepage">
                                <Logo height={60} width={60} text="Lyrix" />
                            </Link>
                            <button
                                type="button"
                                onClick={() => setIsMobileOpen(false)}
                                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                aria-label="Close dashboard menu"
                            >
                                <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </div>

                        <SidebarContent user={user} pathname={pathname} showSignOut={showSignOut} />
                    </aside>
                </div>
            )}

            <aside
                aria-label="Dashboard sidebar"
                className="hidden shrink-0 flex-col border-r border-border bg-background md:flex md:w-[240px] lg:w-[260px]"
            >
                <div className="sticky top-0 flex h-screen flex-col">
                    <div className="flex h-16 items-center border-b border-border px-5">
                        <Link href="/" aria-label="Go to homepage">
                            <Logo height={60} width={60} text="Lyrix" />
                        </Link>
                    </div>

                    <SidebarContent user={user} pathname={pathname} showSignOut={showSignOut} />
                </div>
            </aside>
        </>
    );
}

function SidebarContent({
    user,
    pathname,
    showSignOut,
}: {
    user: SidebarUser;
    pathname: string;
    showSignOut: boolean;
}) {
    return (
        <>
            <div className="px-4 pb-2 pt-5">
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">Workspace</p>
            </div>

            <nav aria-label="Sidebar navigation" className="flex flex-1 flex-col gap-1 px-3 py-1">
                {sidebarLinks.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActivePath(pathname, item.href, item.exact) ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isActivePath(pathname, item.href, item.exact)
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                            }`}
                    >
                        <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="px-3 pb-3">
                <Link
                    href="/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Docs</span>
                </Link>
            </div>

            <div className="flex flex-col gap-3 border-t border-border p-4">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                        {user.avatar}
                    </div>
                    <div className="flex min-w-0 flex-col">
                        <span className="truncate text-sm font-medium text-foreground">{user.name}</span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                            {user.plan}
                        </span>
                    </div>
                </div>

                {showSignOut && (
                    <button
                        type="button"
                        onClick={() => signOut({ callbackUrl: "/login" })}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label="Sign out"
                    >
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                        Sign out
                    </button>
                )}
            </div>
        </>
    );
}
