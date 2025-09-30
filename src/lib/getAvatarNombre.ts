export default function getAvatarNombre(nombre: string, apellido: string | null){
    if(!nombre){
        return null
    }
    return apellido ? nombre[0]+apellido[0] : nombre[0]
}