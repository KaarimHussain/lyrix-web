import MarketingNav from "@/components/marketing/marketing-nav";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <MarketingNav />
            {children}
        </>
    );
}
