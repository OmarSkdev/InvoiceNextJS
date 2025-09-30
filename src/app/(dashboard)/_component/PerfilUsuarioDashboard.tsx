import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { auth } from "@/lib/auth";
import getAvatarNombre from "@/lib/getAvatarNombre";

export default async function PerfilUsuarioDashboard(){

    const sesion = await auth()
    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <div>
                    <Avatar>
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
                    {/* <div>
                        <p>
                            <span>{sesion?.user.nombre}</span>
                        </p>
                    </div> */}
                </div>
            </DropdownMenuTrigger>
        </DropdownMenu>
    )
}