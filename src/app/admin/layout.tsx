'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Globe, Mail, Menu, BarChart, Ticket } from 'lucide-react';
import Logo from '@/components/icons/Logo';
import { Button } from '@/components/ui/button';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/admin/dashboard', icon: <BarChart />, label: 'Dashboard' },
    { href: '/admin/bookings', icon: <Ticket />, label: 'Bookings' },
    { href: '/admin/enquiries', icon: <Mail />, label: 'Enquiries' },
    { href: '/admin/tours', icon: <Globe />, label: 'Tour Catalog' },
  ];

  return (
    <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
    >
        <div className="flex min-h-screen flex-col bg-background">
            <header className="flex h-16 items-center gap-4 border-b bg-background/95 sticky top-0 z-30 px-6">
            <Link href="/admin">
                <div className="flex items-center gap-2">
                <Logo className="w-8 h-8 text-primary" />
                <span className="text-lg font-semibold font-headline hidden sm:inline-block">Admin</span>
                </div>
            </Link>

            <nav className="flex items-center space-x-4 lg:space-x-6 mx-auto">
                {navItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                    'flex items-center text-sm font-medium transition-colors hover:text-primary',
                    pathname.startsWith(item.href) ? 'text-primary' : 'text-muted-foreground'
                    )}
                >
                    {item.icon}
                    <span className="ml-2 hidden sm:inline-block">{item.label}</span>
                </Link>
                ))}
            </nav>

            <div className="flex items-center justify-end space-x-2">
                <Button asChild variant="outline">
                <Link href="/">Back to Site</Link>
                </Button>
            </div>
            </header>
            <main className="flex-1 p-6">{children}</main>
        </div>
        <Toaster />
    </ThemeProvider>
  );
}
