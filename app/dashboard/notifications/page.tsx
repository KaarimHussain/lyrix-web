"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { ArrowLeft, Bell, CheckCheck, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { useNotification } from "@/components/providers/notification-provider";

type NotificationRecord = {
    id: string;
    title: string;
    message: string;
    href?: string | null;
    time: string;
    category: "security" | "project" | "plugin" | "system";
    unread: boolean;
    createdAt: string;
};

type NotificationsPayload = {
    notifications?: Array<{
        id: string;
        title: string;
        message: string;
        href?: string | null;
        category: NotificationRecord["category"];
        unread: boolean;
        createdAt: string;
    }>;
    unreadCount?: number;
    error?: string;
};

function badgeClass(category: NotificationRecord["category"]) {
    if (category === "project") return "border-primary/20 bg-primary/10 text-primary";
    if (category === "plugin") return "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400";
    if (category === "security") return "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
    return "border-border bg-muted text-muted-foreground";
}

function formatRelativeTime(input: string): string {
    const date = new Date(input);
    if (Number.isNaN(date.getTime())) return "Just now";

    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;

    return date.toLocaleDateString();
}

export default function NotificationsPage() {
    const { data: session, status } = useSession();
    const { notify } = useNotification();
    const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loadingNotifications, setLoadingNotifications] = useState(true);
    const [markingRead, setMarkingRead] = useState(false);

    const user = {
        name: session?.user?.name || "User",
        email: session?.user?.email || "",
        plan: "Community",
        avatar: session?.user?.name
            ? session.user.name
                .split(" ")
                .map((part: string) => part[0])
                .join("")
                .toUpperCase()
            : "U",
    };

    const fetchNotifications = useCallback(async () => {
        setLoadingNotifications(true);

        try {
            const response = await fetch("/api/notifications?limit=50", {
                method: "GET",
                cache: "no-store",
            });
            const payload: NotificationsPayload = await response.json().catch(() => ({}));

            if (!response.ok) {
                notify({
                    type: "error",
                    title: "Could not load notifications",
                    description: payload.error || "Please try again.",
                });
                return;
            }

            setNotifications(
                (payload.notifications || []).map((item) => ({
                    ...item,
                    time: formatRelativeTime(item.createdAt),
                }))
            );
            setUnreadCount(payload.unreadCount || 0);
        } catch {
            notify({
                type: "error",
                title: "Connection issue",
                description: "We couldn't load notifications due to a network error.",
            });
        } finally {
            setLoadingNotifications(false);
        }
    }, [notify]);

    useEffect(() => {
        void fetchNotifications();
    }, [fetchNotifications]);

    const markAllRead = async () => {
        if (markingRead || unreadCount === 0) return;

        setMarkingRead(true);
        try {
            const response = await fetch("/api/notifications", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "mark-all-read" }),
            });
            const payload = await response.json().catch(() => ({}));

            if (!response.ok) {
                notify({
                    type: "error",
                    title: "Could not update notifications",
                    description: payload.error || "Please try again.",
                });
                return;
            }

            notify({
                type: "success",
                title: "Notifications updated",
                description: "All notifications were marked as read.",
            });
            void fetchNotifications();
        } catch {
            notify({
                type: "error",
                title: "Connection issue",
                description: "We couldn't update notifications due to a network error.",
            });
        } finally {
            setMarkingRead(false);
        }
    };

    if (status === "loading" || loadingNotifications) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center" role="status" aria-live="polite">
                <Loader2 className="w-8 h-8 animate-spin text-primary" aria-hidden="true" />
                <span className="sr-only">Loading notifications</span>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground flex">
            <DashboardSidebar user={user} />

            <div className="flex-1 min-w-0 flex flex-col">
                <header className="sticky top-0 z-20 h-16 border-b border-border bg-background/90 backdrop-blur-md">
                    <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                            <h1 className="text-sm font-semibold text-foreground">Notifications</h1>
                            <span className="text-xs text-muted-foreground hidden sm:inline">
                                {unreadCount} unread
                            </span>
                        </div>
                        <Link href="/dashboard">
                            <Button variant="outline" size="sm" className="h-8 gap-1.5">
                                <ArrowLeft className="w-3.5 h-3.5" />
                                Back to Dashboard
                            </Button>
                        </Link>
                    </div>
                </header>

                <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6 mb-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Inbox</p>
                                <h2 className="text-2xl font-semibold tracking-tight mt-1">Stay on top of workspace activity</h2>
                                <p className="text-sm text-muted-foreground mt-1">Project events, plugin updates, and security alerts all in one place.</p>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-9 gap-2 w-fit"
                                disabled={markingRead || unreadCount === 0}
                                onClick={markAllRead}
                            >
                                {markingRead ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <CheckCheck className="w-4 h-4" />
                                )}
                                Mark all as read
                            </Button>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-border bg-card overflow-hidden">
                        {notifications.length === 0 ? (
                            <div className="p-8 text-center text-sm text-muted-foreground">
                                No notifications yet.
                            </div>
                        ) : (
                            notifications.map((item, index) => {
                                const body = (
                                    <div className="flex items-start gap-3">
                                        <div className={`mt-1 h-2.5 w-2.5 rounded-full ${item.unread ? "bg-primary" : "bg-muted-foreground/30"}`} />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center justify-between gap-3">
                                                <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                                                <time className="text-[10px] font-mono text-muted-foreground">{item.time}</time>
                                            </div>
                                            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{item.message}</p>
                                            <div className="mt-3 flex items-center gap-2">
                                                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider ${badgeClass(item.category)}`}>
                                                    {item.category}
                                                </span>
                                                {item.category === "security" && <ShieldCheck className="w-3.5 h-3.5 text-muted-foreground" />}
                                                {item.category === "project" && <Bell className="w-3.5 h-3.5 text-muted-foreground" />}
                                            </div>
                                        </div>
                                    </div>
                                );

                                return item.href ? (
                                    <Link
                                        href={item.href}
                                        key={item.id}
                                        className={`block px-5 py-4 transition-colors hover:bg-muted/30 sm:px-6 ${index < notifications.length - 1 ? "border-b border-border" : ""}`}
                                    >
                                        {body}
                                    </Link>
                                ) : (
                                    <article
                                        key={item.id}
                                        className={`px-5 py-4 sm:px-6 ${index < notifications.length - 1 ? "border-b border-border" : ""}`}
                                    >
                                        {body}
                                    </article>
                                );
                            })
                        )}
                    </section>
                </main>
            </div>
        </div>
    );
}
