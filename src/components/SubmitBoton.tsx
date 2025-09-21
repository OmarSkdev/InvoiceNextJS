"use client"
import { useFormStatus } from "react-dom";
import { Button } from "./ui/button";

export default function SubmitBoton({title} : {title: string}){
    const { pending } = useFormStatus()
    return(
        <Button>
            {
                pending ? "Por favor espere ..." : title
            }
        </Button>
    )

}