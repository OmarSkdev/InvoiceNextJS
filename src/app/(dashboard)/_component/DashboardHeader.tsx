import { auth } from "@/lib/auth"
import PerfilUsuarioDashboard from "./PerfilUsuarioDashboard"
import { SidebarTrigger } from "@/components/ui/sidebar"

export default async function DashboardHeader() {
    const sesion = await auth()
    return(
        <header className="sticky top-0 h-14 w-full border-1 backdrop-blur-3xl flex items-center px-4">
            <SidebarTrigger />
            <div>
                Bienvenido <span className="font-semibold">
                <span>{ sesion?.user.nombre ?? "-"}</span>
                <span>{sesion?.user.apellido ?? "-"}</span>
                </span>
            </div>
            <div className="ml-auto w-fit">
                <PerfilUsuarioDashboard 
                    esNombreCompleto={false}
                    esFlechaArriba={false}
                />
            </div>
            
        </header>
    )
}