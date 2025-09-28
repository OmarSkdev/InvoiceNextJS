import Image from "next/image";

export default function Logo(){
    return(
        <div>
            <Image 
            src={'/logo.png'}
            alt="Generar Factura"
            width={180}
            height={50}

        />
        </div>
        
    )
}