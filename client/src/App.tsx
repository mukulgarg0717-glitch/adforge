import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

import Home from "@/pages/home";
import History from "@/pages/history";
import Pricing from "@/pages/pricing";
import Terms from "@/pages/terms";
import Privacy from "@/pages/privacy";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/history" component={History} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/terms" component={Terms} />
      <Route path="/privacy" component={Privacy} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const sidebarStyle = {
    "--sidebar-width": "18rem",
    "--sidebar-width-icon": "4rem",
  } as React.CSSProperties;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={sidebarStyle}>
          <div className="flex min-h-screen w-full bg-background overflow-hidden selection:bg-primary/10 selection:text-primary">
            <AppSidebar />
            
            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
              <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/40 px-4 h-14 flex items-center md:hidden">
                <SidebarTrigger className="text-foreground hover:bg-muted p-2 rounded-md transition-colors" />
                <span className="ml-3 font-display font-bold text-lg">AdForge</span>
              </header>
              
              <main className="flex-1 overflow-y-auto overflow-x-hidden focus:outline-none">
                <div className="hidden md:block absolute top-6 left-6 z-40">
                   <SidebarTrigger className="text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors shadow-sm bg-background border border-border/50" />
                </div>
                <Router />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
