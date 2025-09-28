import z from "zod";

export const onboardingSchema = z.object({
    nombre: z
        .string()
        .min(3, { message: "Nombre es requerido" })
        .max(50, { message: "Nombre max. 50 caracteres" }),
    apellido: z
        .string()
        .min(3, { message: "Nombre es requerido" })
        .max(50, { message: "Nombre max. 50 caracteres" }),
    divisa: z
        .string({ message: "Seleccione Moneda" }).optional()     

})

