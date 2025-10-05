'use client'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { divisaOpcion } from "@/lib/utils";
import { onboardingSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

interface EditPerfilUsuario{
    nombre: string | undefined;
    apellido: string | undefined;
    email: string | undefined | null;
    divisa: string | undefined;

}



export default function EditPerfilUsuario({
    nombre,apellido,email,divisa,
}:EditPerfilUsuario) {

        const { 
            register,
            handleSubmit,
            formState : { errors},
            } = useForm<z.infer<typeof onboardingSchema>>({
            resolver: zodResolver(onboardingSchema),
            defaultValues : {
                divisa : divisa,
                nombre : nombre,
                apellido : apellido
            },
        });
    
        const [isLoading,setIsLoading] = useState<boolean>(false);
        const router = useRouter();
    
        const onSubmit = async(data : z.infer<typeof onboardingSchema>) => {
            try {
                setIsLoading(true)
                const respuesta = await fetch('/api/user',{
                    method: 'put',
                    body: JSON.stringify(data)
                })
                const respuestaData = await respuesta.json()
    
                if(respuesta.status === 200){
                    router.push('/dashboard')
                }
            } catch (error) {
                console.log(error);            
            }finally{
                setIsLoading(false)
            }
            console.log(data)
        }


    return (
        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid gap-2">
                            <Label>Nombre</Label>
                            <Input
                                placeholder="Juan"
                                type="text"
                                {...register("nombre",{ required : true})}
                                disabled={isLoading}
                                
                            />
                            { errors.nombre && (
                                <p className="text-xs text-red-500">
                                    {errors.nombre.message}
                                </p>
                            )}
                        </div>
                        <div className="grid gap-2">
                            <Label>Apellido</Label>
                            <Input
                                placeholder="Soto"
                                type="text"
                                {...register("apellido", { required : true })}
                                disabled={isLoading}

                                
                            />
                            { errors.apellido && (
                                <p className="text-xs text-red-500">
                                    {errors.apellido.message}
                                </p>
                            )}
                        </div>
                        
                        <div className="grid gap-2">
                            <Label>Seleccionar Divisa</Label>
                            <Select
                                value="CLP"
                                {...register("divisa")}
                                disabled={isLoading}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Seleccione Divisa" />
                                </SelectTrigger>
                                <SelectContent >
                                    {
                                        Object.keys(divisaOpcion).map((item: string, index: number)=>{
                                            return(
                                                <SelectItem key={item} value={item}>{item}</SelectItem>    
                                            );
                                        })
                                    }
                                                                    
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label>Email</Label>
                            <Input 
                                placeholder="Tu email principal"
                                type="email"
                                value={email ?? ''}
                                required
                                disabled={true}
                            />

                        </div>
                        <Button disabled={isLoading}>
                            {
                                isLoading ? "Por favor espere..." : "Finalizar Onboarding"
                            }
                            
                        </Button>
                    </form>
    )
}