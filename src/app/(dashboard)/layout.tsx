import { PaginaProtegida } from "@/components/CheckAuth";
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "./_component/DashBoardSideBar";
import PerfilUsuarioDashboard from "./_component/PerfilUsuarioDashboard";

export default function DashboardLayout({children} : { children : React.ReactNode}){
    return(
        <SidebarProvider>
            <DashboardSidebar>
                <PerfilUsuarioDashboard />
            </DashboardSidebar >    
            <main className="">
                {children}
                <PaginaProtegida />
            </main>
        </SidebarProvider>        
    )
}