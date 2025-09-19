"use client";

import * as React from 'react';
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
  useSidebar,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { navItems } from '@/components/nav-items';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu } from 'lucide-react';
import { cn } from '@/lib/utils';


function AppName() {
  const { open } = useSidebar();
  return (
    <h1
      className={cn(
        "font-headline text-lg font-medium tracking-tight transition-opacity duration-200",
        open ? "opacity-100" : "opacity-0"
      )}
    >
      HealthTest AI
    </h1>
  );
}

function DesktopSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      className="hidden lg:flex"
      collapsible="icon"
      variant="sidebar"
    >
      <SidebarHeader>
        <Logo />
        <AppName />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={{ children: item.label, side: "right" }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}

function MobileSidebar() {
    const pathname = usePathname();
    const [open, setOpen] = React.useState(false);

    React.useEffect(() => {
        setOpen(false);
    }, [pathname]);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 lg:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0">
          <nav className="grid gap-2 text-lg font-medium p-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 text-lg font-semibold mb-4"
            >
              <Logo />
              <span className="font-headline">HealthTest AI</span>
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 transition-all",
                    pathname.startsWith(item.href) ? "bg-muted text-primary" : "text-muted-foreground hover:text-primary"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const currentPage = navItems.find((item) => item.href === pathname);

  return (
    <SidebarProvider defaultOpen>
       <div className="flex min-h-screen w-full flex-col">
        <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background/80 px-4 md:px-6 z-50 backdrop-blur-sm">
            <div className='flex items-center gap-4'>
                <div className="lg:hidden">
                    <MobileSidebar />
                </div>
                <div className='hidden lg:flex'>
                    <SidebarTrigger />
                </div>
                <h1 className="hidden md:block font-headline text-xl font-semibold">
                    {currentPage?.label || 'Dashboard'}
                </h1>
            </div>
            
        </header>
        <div className="flex flex-1">
            <DesktopSidebar />
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                {children}
            </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
