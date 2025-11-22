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
        <SidebarProvider>
          <div className="flex min-h-screen flex-col bg-background">
             <header className="flex h-14 items-center gap-4 border-b bg-background/95 sticky top-0 z-30 px-6">
                <div className='hidden md:flex'>
                  <SidebarTrigger />
                </div>
                <Link href="/admin" className="md:hidden">
                  <div className="flex items-center gap-2">
                    <Logo className="w-8 h-8 text-primary" />
                    <span className="text-lg font-semibold font-headline">Admin</span>
                  </div>
                </Link>
                <div className='md:hidden ml-auto'>
                  <SidebarTrigger>
                    <Menu />
                  </SidebarTrigger>
                </div>
                <div className="hidden md:flex flex-1 items-center justify-end space-x-2">
                   <h1 className="text-lg font-semibold flex-1">
                    {navItems.find(item => pathname.startsWith(item.href))?.label || 'Admin'}
                  </h1>
                  <Button asChild variant="outline">
                    <Link href="/">Back to Site</Link>
                  </Button>
                </div>
              </header>
              <div className="flex flex-1">
                <Sidebar collapsible="icon" className="border-r">
                <SidebarHeader>
                  <Link href="/admin">
                    <div className="flex items-center gap-2">
                      <Logo className="w-8 h-8 text-primary" />
                      <span className="text-lg font-semibold font-headline">Admin</span>
                    </div>
                  </Link>
                </SidebarHeader>
                <SidebarContent>
                  <SidebarMenu>
                    {navItems.map((item) => (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          asChild
                          isActive={pathname.startsWith(item.href)}
                          tooltip={{ children: item.label }}
                        >
                          <Link href={item.href}>
                            {item.icon}
                            <span>{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarContent>
              </Sidebar>
              <main className="flex-1 p-6">{children}</main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
    </ThemeProvider>
  );
}
