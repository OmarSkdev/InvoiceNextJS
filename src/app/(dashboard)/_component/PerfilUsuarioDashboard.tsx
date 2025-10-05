import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { auth, signOut } from "@/lib/auth";
import getAvatarNombre from "@/lib/getAvatarNombre";
import { ChevronDown } from "lucide-react";
import PerfilUsuario from "./PerfilUsuario";

interface IPerfilUsuarioDropDown{
    esNombreCompleto : boolean,
    esFlechaArriba : boolean
}

export default async function PerfilUsuarioDashboard({esNombreCompleto,esFlechaArriba} : IPerfilUsuarioDropDown){

    const sesion = await auth()
    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 cursor-pointer">
                    <Avatar className="border size-9 bg-neutral-300 cursor-pointer">
                        <AvatarImage src={sesion?.user.image as string} />
                        <AvatarFallback>
                            {
                                getAvatarNombre(
                                    sesion?.user.nombre as string,
                                    sesion?.user.apellido as string
                                )
                            }
                        </AvatarFallback>
                    </Avatar>
                    {
                        esNombreCompleto && (
                            <div>
                                <p className="text-ellipsis line-clamp-1 font-medium">
                                    <span>{sesion?.user.nombre}</span>
                                    {" "}
                                    <span>{sesion?.user.apellido}</span>
                                </p>
                            </div>
                        )                        
                    }
                    {
                      esFlechaArriba && <ChevronDown className="transition-all ml-auto" />                        
                    }                    
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full min-w-[250px]">
                <DropdownMenuLabel>
                    Mi Cuenta
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                            {/* Perfil de Usuario */}
                <PerfilUsuario />
                <DropdownMenuItem onClick={async () => {
                    "use server";
                    await signOut();
                 }}
                    className="bg-red-50 text-red-500 hover:bg-red-100 font-medium 
                    cursor-pointer">
                    Cerrar Sesión
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}