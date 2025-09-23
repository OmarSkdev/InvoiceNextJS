// componente para pagina proegida

import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

// dashboard
export async function PaginaProtegida(){
    const sesion = await auth()

    if (!sesion) {
        redirect('/login')
    }
    return (
        <></>
    )
}

export async function PaginaDesprotegida() {
    const sesion = await auth();

    if (sesion) {
        redirect('/dashboard')
    }

    return <></>
}