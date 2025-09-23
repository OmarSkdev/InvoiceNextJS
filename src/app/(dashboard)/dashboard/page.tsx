import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth";

export default function DashboardPage(){
    return(
       <div>
        DASHBOARD
            <Button onClick={async()=>{
                "use server"
                await signOut()
            }}>
                Cerrar Sesión
            </Button>
       </div>
    )
}