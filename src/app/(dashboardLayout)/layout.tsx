import { AppSidebar } from "@/components/layout/app-sidebar";

export default async function DashboardLayout({
    admin,
    user,
}: {
    children: React.ReactNode;
    admin: React.ReactNode;
    user: React.ReactNode;
}) {
    const userInfo = {
        role: "user",
    };

    return (
        <div className="flex min-h-screen">
            <AppSidebar user={userInfo} />
            <div className="flex-1 flex flex-col">
                <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
                    <h1 className="text-lg font-semibold">Dashboard</h1>
                </header>
                <main className="flex flex-1 flex-col gap-4 p-4">
                    {userInfo.role === "admin" ? admin : user}
                </main>
            </div>
        </div>
    );
}