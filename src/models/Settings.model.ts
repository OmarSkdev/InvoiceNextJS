import mongoose from "mongoose";

interface ISignature {
    nombre: string;
    imagen: string
}

interface ISettings {
    _id? : mongoose.Types.ObjectId;
    facturaLogo : string,
    firma:  ISignature,
    userId: mongoose.Types.ObjectId;
    createdAt? : Date,
    updatedAt? : Date
}

const firmaSchema = new mongoose.Schema<ISignature>({
    nombre : { type : String , default : null },
    imagen : { type : String , default : null }
},{
    _id : false
})

const settingsSchema = new mongoose.Schema<ISettings>({
    facturaLogo : { type : String, default : null },
    firma : firmaSchema,
    userId : { type : mongoose.Schema.ObjectId, ref : "user", required: true}
},{
    timestamps : true
})

const SettingsModel = new mongoose.models.setting || mongoose.model("setting",settingsSchema)

export default SettingsModel
