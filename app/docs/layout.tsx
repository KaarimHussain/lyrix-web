import { Footer } from "@/components/landing/Footer";
import { DocsNavbar } from "@/components/docs/DocsNavbar";
import { DocsNav, DocsSidebar } from "@/components/docs/DocsSidebar";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            <DocsNavbar />
            <div className="flex flex-1 container mx-auto px-4 md:px-6 gap-8">
                <DocsSidebar />
                <main className="flex-1 min-w-0 py-10">
                    <details className="mb-8 rounded-xl border border-border p-4 md:hidden">
                        <summary className="cursor-pointer text-sm font-medium">All docs</summary>
                        <div className="mt-4"><DocsNav /></div>
                    </details>
                    {children}
                </main>
            </div>
            <Footer />
        </div>
    );
}