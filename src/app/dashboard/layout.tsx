import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, Search } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <SidebarNav />
        <SidebarInset className="flex-1 flex flex-col min-w-0 bg-background overflow-hidden">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-6 backdrop-blur-md">
            <SidebarTrigger className="md:hidden" />
            
            <div className="flex-1 relative max-w-md hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search patients, records, or diagnostics..." 
                className="w-full h-10 pl-10 pr-4 rounded-full border bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm transition-all"
              />
            </div>

            <div className="ml-auto flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="size-5 text-muted-foreground" />
                <span className="absolute top-2 right-2 size-2 bg-destructive rounded-full border-2 border-background" />
              </Button>
              
              <div className="h-8 w-px bg-border mx-2" />
              
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold leading-none">Dr. Arvind Mehta</p>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase mt-1">Senior Cardiologist</p>
                </div>
                <Avatar className="size-9 border-2 border-primary/20">
                  <AvatarImage src="https://picsum.photos/seed/dr1/100/100" />
                  <AvatarFallback>AM</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </header>
          
          <main className="flex-1 overflow-y-auto p-6 md:p-8">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
