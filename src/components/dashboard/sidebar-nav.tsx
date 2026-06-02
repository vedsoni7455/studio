"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Video, 
  Dna, 
  BellRing, 
  FileText,
  Settings,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  SidebarSeparator
} from "@/components/ui/sidebar";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Patients (EHR)", icon: Users, href: "/dashboard/patients" },
  { name: "AI Diagnostics", icon: Stethoscope, href: "/dashboard/diagnostics" },
  { name: "Teleconsult", icon: Video, href: "/dashboard/consultations" },
  { name: "Health Twin", icon: Dna, href: "/dashboard/health-twin" },
  { name: "Health Alerts", icon: BellRing, href: "/dashboard/alerts" },
  { name: "Clinical Records", icon: FileText, href: "/dashboard/records" },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar className="bg-sidebar">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Stethoscope className="text-white size-6" />
          </div>
          <div>
            <h1 className="font-headline text-lg font-bold text-white tracking-tight">MediAssist AI</h1>
            <p className="text-[10px] text-sidebar-foreground/50 uppercase font-bold tracking-widest">Clinical Intelligence</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-4 py-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton 
                asChild 
                isActive={pathname === item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-6 rounded-xl transition-all duration-200",
                  pathname === item.href 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white"
                )}
              >
                <Link href={item.href}>
                  <item.icon className="size-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <SidebarSeparator className="mb-4 bg-sidebar-border" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              asChild
              isActive={pathname === "/dashboard/settings"}
              className={cn(
                "flex items-center gap-3 px-4 py-6 rounded-xl transition-all duration-200",
                pathname === "/dashboard/settings" 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white"
              )}
            >
              <Link href="/dashboard/settings">
                <Settings className="size-5" />
                <span className="font-medium">Settings & Help</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton className="flex items-center gap-3 px-4 py-6 rounded-xl text-destructive hover:bg-destructive/10">
              <LogOut className="size-5" />
              <span className="font-medium">Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
