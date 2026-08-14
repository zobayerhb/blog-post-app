import * as React from "react";
import Link from "next/link";
import { adminRoutes } from "@/routes/adminRoutes";
import { userRoutes } from "@/routes/userRoutes";
import { Route } from "@/types";


export function AppSidebar({
    user,
    ...props
}: { user: { role: string } } & React.HTMLAttributes<HTMLDivElement>) {
    let routes: Route[] = [];

    switch (user.role) {
        case "admin":
            routes = adminRoutes;
            break;
        case "user":
            routes = userRoutes;
            break;
        default:
            routes = [];
            break;
    }

    return (
        <div className="w-64 border-r bg-gray-50/40 min-h-screen" {...props}>
            <div className="p-4">
                <h2 className="text-xl font-bold mb-6">Menu</h2>
                <nav className="space-y-6">
                    {routes.map((lable) => (
                        <div key={lable.title}>
                            <h3 className="mb-2 text-sm font-semibold text-gray-500 uppercase tracking-wider">{lable.title}</h3>
                            <ul className="space-y-1">
                                {lable.items.map((item) => (
                                    <li key={item.title}>
                                        <Link
                                            href={item.url}
                                            className="block px-3 py-2 text-sm rounded-md text-gray-700 hover:bg-gray-200 transition-colors"
                                        >
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </div>
        </div>
    );
}