import MarketingNav from "@/components/marketing/marketing-nav";
import NextAuthSessionProvider from "@/components/providers/session-provider";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <NextAuthSessionProvider>
            <MarketingNav />
            {children}
        </NextAuthSessionProvider>
    );
}
