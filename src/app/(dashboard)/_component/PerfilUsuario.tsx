import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import EditPerfilUsuario from "./EditPerfilUsuario";
import { auth } from "@/lib/auth";

export default async function PerfilUsuario(){
    const sesion = await auth()
    return(
        <Dialog>
            <DialogTrigger className="w-full text-left px-2 py-1 cursor-pointer 
                                      hover:bg-muted-foreground/5  ">
                Perfil
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Perfil</DialogTitle>
                    <DialogDescription>Edita los detalles de tu perfil</DialogDescription>
                </DialogHeader>
                <EditPerfilUsuario
                    nombre={sesion?.user.nombre}
                    apellido={sesion?.user.apellido}
                    email={sesion?.user.email}
                    divisa={sesion?.user.divisa}
                />            
            </DialogContent>            
        </Dialog>
    );
}
