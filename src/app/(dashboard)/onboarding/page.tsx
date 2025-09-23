import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select";
import { divisaOpcion } from "@/lib/utils";
import { SelectItem } from "@radix-ui/react-select";

export default function OnboardingPage(){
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
                    <form className="grid gap-4">
                        <div className="grid gap-2">
                            <Label>Nombre</Label>
                            <Input
                                placeholder="Juan"
                                type="text"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Apellido</Label>
                            <Input
                                placeholder="Soto"
                                type="text"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Seleccionar Divisa</Label>
                            <Select>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Seleccione Divisa" />
                                </SelectTrigger>
                                <SelectContent >
                                    {
                                        Object.keys(divisaOpcion).map((item: string,index: number)=>{
                                            return(
                                                <SelectItem key={item} value={item}>{item}</SelectItem>    
                                            )
                                        })
                                    }
                                                                    
                                </SelectContent>
                            </Select>
                        </div>
                        <Button>
                            Finalizando onboarding
                        </Button>
                    </form>
                </CardContent>

            </Card>
        </div>
    )
}