import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const Header = () => {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2">
                        <BookOpen className="h-6 w-6 text-primary" />
                        <span className="text-xl font-bold tracking-tight">BlogApp</span>
                    </Link>
                </div>

                {/* Menu Content */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="/" className="transition-colors hover:text-primary text-foreground">
                        Home
                    </Link>
                    <Link href="/blogs" className="transition-colors hover:text-primary text-muted-foreground">
                        Blogs
                    </Link>
                    <Link href="/about" className="transition-colors hover:text-primary text-muted-foreground">
                        About
                    </Link>
                    <Link href="/contact" className="transition-colors hover:text-primary text-muted-foreground">
                        Contact
                    </Link>
                </nav>

                {/* Authentication Buttons & Theme Toggle */}
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <Link href="/login">
                        <Button variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
                    </Link>
                    <Link href="/register">
                        <Button>Register</Button>
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;