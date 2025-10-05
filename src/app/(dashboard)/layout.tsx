import { PaginaProtegida } from "@/components/CheckAuth";
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "./_component/DashBoardSideBar";
import PerfilUsuarioDashboard from "./_component/PerfilUsuarioDashboard";
import DashboardHeader from "./_component/DashboardHeader";
import { Suspense } from "react";

export default function DashboardLayout({children} : { children : React.ReactNode}){
    return(
        <SidebarProvider>
            <DashboardSidebar>
                <PerfilUsuarioDashboard
                    esNombreCompleto
                    esFlechaArriba
                />
            </DashboardSidebar >    
            <main className="w-full relative">
                <DashboardHeader />
                <Suspense fallback={<p>Cargando...</p>}>
                    {children}
                </Suspense>                
                <PaginaProtegida />
            </main>
        </SidebarProvider>        
    )
}