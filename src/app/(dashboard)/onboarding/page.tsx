"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { divisaOpcion } from "@/lib/utils";
import { onboardingSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { useRouter } from "next/navigation";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

export default function OnboardingPage() {
    const { 
        register,
        handleSubmit,
        formState : { errors},
        } = useForm<z.infer<typeof onboardingSchema>>({
        resolver: zodResolver(onboardingSchema),
        defaultValues : {
            divisa : "CLP",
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



    return(
        
        <div className="flex justify-center items-center flex-col min-h-dvh h-dvh overflow-auto ">
        <div className="absolute top-0 z-[-2] h-screen w-screen bg-white bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"></div>
        <div className="absolute h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        
            <Card className="min-w-xs lg:min-w-sm w-full max-w-sm relative z-10">
                <CardHeader>
                    <CardTitle>Estás casi terminado</CardTitle>
                    <CardDescription>Ingresa tu información para crear tu cuenta</CardDescription>
                </CardHeader>
                <CardContent>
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
                        <Button disabled={isLoading}>
                            {
                                isLoading ? "Por favor espere..." : "Finalizar Onboarding"
                            }
                            
                        </Button>
                    </form>
                </CardContent>

            </Card>
        </div>
    )
}