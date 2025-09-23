import { PaginaProtegida } from "@/components/CheckAuth";

export default function DashboardLayout({children} : { children : React.ReactNode}){
    return(
        <main className="">
            {children}
            <PaginaProtegida />
        </main>
    )
}