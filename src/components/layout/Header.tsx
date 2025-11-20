
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "../icons/Logo";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { Menu, Plane, Globe, Map } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "../theme-toggle";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/destinations", label: "Destinations", icon: <Globe className="mr-2 h-4 w-4" /> },
    { href: "/tours", label: "Tours", icon: <Map className="mr-2 h-4 w-4" /> },
    { href: "/flights", label: "Book Your Flight", icon: <Plane className="mr-2 h-4 w-4" /> },
    { href: "/contact", label: "Contact" },
];

export default function Header() {
    const pathname = usePathname();
    const [isSheetOpen, setSheetOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-20 items-center">
                <div className="mr-8 flex">
                    <Link href="/" className="flex items-center space-x-2">
                        <Logo className="h-12 w-auto" />
                    </Link>
                </div>
                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center transition-colors hover:text-primary",
                                pathname === link.href ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {link.icon}
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="flex flex-1 items-center justify-end space-x-2">
                    <ThemeToggle />
                     <Button asChild className="hidden md:inline-flex bg-primary text-primary-foreground hover:bg-primary/90">
                        <Link href="/admin">Admin Portal</Link>
                    </Button>
                    <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu />
                                <span className="sr-only">Toggle Menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left">
                            <SheetHeader>
                               <Link href="/" className="flex items-center space-x-2" onClick={() => setSheetOpen(false)}>
                                    <Logo className="h-10 w-auto" />
                                </Link>
                                <SheetTitle className="sr-only">Main Menu</SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col space-y-4 mt-4">
                                <nav className="flex flex-col space-y-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setSheetOpen(false)}
                                        className={cn(
                                            "px-3 py-2 rounded-md text-base font-medium transition-colors hover:bg-secondary flex items-center",
                                            pathname === link.href ? "bg-secondary text-primary" : "text-muted-foreground"
                                        )}
                                    >
                                        {link.icon}
                                        {link.label}
                                    </Link>
                                ))}
                                </nav>
                                <Button asChild>
                                    <Link href="/admin" onClick={() => setSheetOpen(false)}>Admin Portal</Link>
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
