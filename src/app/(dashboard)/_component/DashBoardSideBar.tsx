"use client"
import Logo from "@/components/Logo";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { BookAIcon, LayoutDashboardIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PerfilUsuarioDashboard from "./PerfilUsuarioDashboard";
import React from "react";

export default function DashboardSidebar({children} : {children : React.ReactNode}){
    const pathname = usePathname()
    return(
        <Sidebar>
            <SidebarHeader className="p-4">
                <Logo />
            </SidebarHeader>
            <SidebarContent className="p-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                        
                        <Link href={"/dashboard"} className={cn(pathname === "/dashboard" && "bg-purple-500")}>
                        <LayoutDashboardIcon />
                        <span>Dashboard</span>
                        </Link>
                    </SidebarMenuButton>
                    </SidebarMenuItem>  

                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                        
                        <Link href={"/factura"} className={cn(pathname === "/factura" && "bg-white-500")}>
                        <BookAIcon />
                        <span>Factura</span>
                        </Link>
                    </SidebarMenuButton>
                    </SidebarMenuItem>                   
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                        
                            <Link href={"/settings"} className={cn(pathname === "/settings" && "bg-white-500")}>
                                <BookAIcon />
                            <span>Settings</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>  
                </SidebarMenu>  
                {children}             
            </SidebarFooter>
        </Sidebar>
    )
}