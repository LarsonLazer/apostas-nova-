
"use client"

import {
  Home,
  LayoutGrid,
  Gift,
  Info,
  ShieldCheck,
  Share2,
  Star,
  Settings,
  Zap,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import Link from "next/link"
import {usePathname} from "next/navigation"

const mainNavItems = [
  {title: "Início", icon: Home, url: "/"},
  {title: "Casas de Apostas", icon: LayoutGrid, url: "/casas"},
  {title: "Ficha Rápida", icon: Zap, url: "/ficha-rapida"},
  {title: "Promoções", icon: Gift, url: "/promocoes"},
  {title: "Admin", icon: Settings, url: "/admin"},
]

const infoNavItems = [
  {title: "Sobre", icon: Info, url: "/sobre"},
  {title: "Política de Privacidade", icon: ShieldCheck, url: "/privacidade"},
]

const actionNavItems = [
  {title: "Compartilhar", icon: Share2, action: "share"},
  {title: "Avaliar", icon: Star, action: "rate"},
]

export function AppSidebar() {
  const pathname = usePathname();

  const handleAction = (action: string) => {
    if (action === 'share') {
      if (navigator.share) {
        navigator.share({
          title: 'Lazer Apostas Angola',
          text: 'As melhores casas de apostas de Angola em um só lugar!',
          url: window.location.origin,
        });
      }
    }
  };

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-black text-xl">
            L
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-bold text-lg text-primary tracking-tight">LAZER</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Apostas Angola</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2 space-y-6">
        <SidebarMenu>
          {mainNavItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.url}
                tooltip={item.title}
                className="transition-all hover:bg-sidebar-accent"
              >
                <Link href={item.url}>
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <SidebarSeparator className="mx-2" />

        <SidebarMenu>
          {infoNavItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.url}
                tooltip={item.title}
                className="transition-all hover:bg-sidebar-accent"
              >
                <Link href={item.url}>
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <SidebarSeparator className="mx-2" />

        <SidebarMenu>
          {actionNavItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                onClick={() => handleAction(item.action!)}
                tooltip={item.title}
                className="transition-all hover:bg-sidebar-accent"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="text-center group-data-[collapsible=icon]:hidden">
          <p className="text-[10px] text-muted-foreground font-medium mb-2 uppercase tracking-tighter">Powered by Lazer</p>
          <div className="flex justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] text-muted-foreground">Servers Online</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
