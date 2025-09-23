import SubmitBoton from "@/components/SubmitBoton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { auth, signIn } from "@/lib/auth";


export default async function LoginPage(){
    const sesion = await auth();
    console.log(sesion);
    
    return(
        <Card className="max-w-sm min-w-xs lg:min-w-sm">
            <CardHeader>
                <CardTitle className="text-xl w-full">Login</CardTitle>
                <CardDescription>
                    Ingresa tu correo para entrar a tu cuenta
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form 
                    className="grid gap-6"
                    action={async (formData)=>{
                        "use server"
                        await signIn("resend", formData)                        
                    }}
                >
                    <div className="grid gap-2">
                        <Label>EMAIL:</Label>
                        <Input
                            placeholder="hola@ejemplo.com"
                            required
                            type="email"
                            name="email"
                        >
                        </Input>
                    </div>
                    <SubmitBoton title="Login" />
                </form>
            </CardContent>
        </Card>
    )
}