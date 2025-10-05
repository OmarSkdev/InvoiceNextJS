import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function settingsPagina(){
    return(
        <div className="p-4">
            <div>
                <h1 className="font-semibold text-xl">Configuraciones</h1>
            </div>
            <Accordion type="multiple">
                {/* Logo Factura */}
                <AccordionItem value="Logo-Factura">
                    <AccordionTrigger className="font-semibold text-base cursor-pointer">
                        Firma Factura
                    </AccordionTrigger>
                    <AccordionContent>
                        Contenido Logo Factura
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="Firma-Factura">
                    <AccordionTrigger className="font-semibold text-base cursor-pointer">
                        Firma Factura
                    </AccordionTrigger>
                    <AccordionContent>
                        Formulario
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
            
            
        </div>
    )
}