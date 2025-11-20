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
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Globe, Mail, Menu, BarChart, Ticket } from 'lucide-react';
import Logo from '@/components/icons/Logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('min-h-screen bg-background font-body antialiased')}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <SidebarProvider>
              <div className="flex min-h-screen bg-background">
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
                <SidebarInset className="max-w-full flex-1 flex flex-col">
                  <header className="flex h-14 items-center gap-4 border-b bg-background/95 sticky top-0 z-30 px-6">
                    <div className='md:hidden'>
                      <SidebarTrigger>
                        <Menu />
                      </SidebarTrigger>
                    </div>
                    <div className="flex-1">
                      <h1 className="text-lg font-semibold">
                        {navItems.find(item => pathname.startsWith(item.href))?.label || 'Admin'}
                      </h1>
                    </div>
                    <Button asChild variant="outline">
                      <Link href="/">Back to Site</Link>
                    </Button>
                  </header>
                  <main className="flex-1 py-6 px-4 md:px-6">{children}</main>
                </SidebarInset>
              </div>
            </SidebarProvider>
            <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
