import Header from "@/components/modules/homepage/header";

export default function CommonLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Header />
            <main className="w-full">
                {children}
            </main>
        </>
    );
}