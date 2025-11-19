"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "../icons/Logo";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/tours", label: "Tours" },
    { href: "/itinerary-builder", label: "Itinerary Builder" },
    { href: "/contact", label: "Contact" },
];

export default function Header() {
    const pathname = usePathname();
    const [isSheetOpen, setSheetOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center">
                <div className="mr-4 flex">
                    <Link href="/" className="flex items-center space-x-2">
                        <Logo className="h-8 w-8 text-primary" />
                        <span className="hidden font-bold sm:inline-block font-headline">
                            World Adventure Holidays
                        </span>
                    </Link>
                </div>
                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "transition-colors hover:text-primary",
                                pathname === link.href ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="flex flex-1 items-center justify-end space-x-4">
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
                            <div className="flex flex-col space-y-4">
                                <Link href="/" className="flex items-center space-x-2" onClick={() => setSheetOpen(false)}>
                                    <Logo className="h-8 w-8 text-primary" />
                                    <span className="font-bold font-headline">World Adventure</span>
                                </Link>
                                <nav className="flex flex-col space-y-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setSheetOpen(false)}
                                        className={cn(
                                            "px-3 py-2 rounded-md text-base font-medium transition-colors hover:bg-secondary",
                                            pathname === link.href ? "bg-secondary text-primary" : "text-muted-foreground"
                                        )}
                                    >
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
