import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { auth } from "@/lib/auth";

export default async function PerfilUsuarioDashboard(){

    const sesion = await auth()
    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <div>
                    <Avatar>
                        <AvatarImage src={sesion?.user.image as string} />
                        <AvatarFallback>
                            AP
                        </AvatarFallback>
                    </Avatar>
                </div>
            </DropdownMenuTrigger>
        </DropdownMenu>
    )
}