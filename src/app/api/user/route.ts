import { auth } from "@/lib/auth";
import { conectarBD } from "@/lib/conectarBD";
import UserModel from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest) {
    try {
        const { nombre, apellido, divisa } = await request.json()

        const sesion = await auth();

        if (!sesion){
            return NextResponse.json({
                message : "Acceso No Autorizado"
            },{
                status : 401,
            })
        }

        // funcion conectar BD

        await conectarBD()

        const detallesUsuario = await UserModel.findByIdAndUpdate(sesion.user?.id,{
            nombre,
            apellido,
            divisa
        })

        return NextResponse.json({
            message : "Usuario actualizado correctamente"
        })
    } catch (error : any) {
        return NextResponse.json({
            message : error || error.message || "Algo ha ido mal"
        },{
            status : 500
        })
    }
}