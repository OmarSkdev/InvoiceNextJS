import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!

if (!MONGODB_URI) {
    throw new Error('MONGODB_URI no encuentra .env file')
}

let cached = global.mongoose

if(!cached){
    cached = global.mongoose = { conn : null , promise : null}
}

//conectar BD funcion
export async function conectarBD() {
    if(cached.conn){
        return cached.conn
    }

    //promesa no está disponible
    if(!cached.promise){
        const opciones = {
            bufferCommands : false,
            maxPoolSize : 10
        }
        cached.promise = mongoose.connect(MONGODB_URI,opciones).then(mongoose => mongoose.connection)
    }

    //promesa está disponoble
    try {
        cached.conn = await cached.promise
    } catch (error) {
        cached.promise = null
        process.exit(1)
        
    }
}