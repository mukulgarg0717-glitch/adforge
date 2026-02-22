import { Sparkles, History, Crown, Zap, ScrollText, ShieldCheck } from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Generate Ads", url: "/", icon: Sparkles },
  { title: "History", url: "/history", icon: History },
  { title: "Upgrade Plan", url: "/pricing", icon: Crown },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar className="border-r border-border bg-sidebar">
      <SidebarHeader className="p-6 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-[0_0_15px_0_rgba(212,175,55,0.4)]">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <div className="font-display font-extrabold text-xl tracking-tight text-primary leading-none">
              AdForge
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">AI Ad Generator</div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-5">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-2 px-3">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {navItems.map((item) => {
                const isActive = location === item.url;
                const isUpgrade = item.url === "/pricing";
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={`transition-all duration-200 py-3 px-4 rounded-xl ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-[0_0_20px_0_rgba(212,175,55,0.25)] hover:bg-primary/90 hover:text-primary-foreground"
                          : isUpgrade
                          ? "text-primary border border-primary/30 hover:bg-primary/10 hover:text-primary mt-2"
                          : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      }`}
                    >
                      <Link href={item.url} className="flex items-center gap-3" data-testid={`link-nav-${item.title.toLowerCase().replace(/\s/g, '-')}`}>
                        <item.icon
                          className={`h-5 w-5 ${
                            isActive ? "text-primary-foreground" : isUpgrade ? "text-primary" : "text-muted-foreground"
                          }`}
                        />
                        <span className="font-semibold text-sm">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border">
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-bold text-primary">Free Plan</span>
          </div>
          <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
            3 generations total. Upgrade to Plus, Premium, or Enterprise.
          </p>
          <Link href="/pricing">
            <button
              data-testid="button-sidebar-upgrade"
              className="w-full h-8 rounded-lg bg-primary text-primary-foreground text-xs font-bold tracking-wide hover:bg-primary/90 transition-colors"
            >
              View Plans
            </button>
          </Link>
        </div>
        <div className="flex items-center gap-3 mt-3 px-2">
          <Link
            href="/terms"
            data-testid="link-terms"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ScrollText className="h-3.5 w-3.5" />
            Terms
          </Link>
          <span className="text-muted-foreground/40 text-xs">·</span>
          <Link
            href="/privacy"
            data-testid="link-privacy"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Privacy Policy
          </Link>
        </div>
        <p className="mt-2 px-2 text-xs text-muted-foreground/50">
          © 2026 AdForge. All Rights Reserved.
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
