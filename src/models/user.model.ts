import mongoose from "mongoose";

interface IUser {
    _id? : mongoose.Types.ObjectId;
    nombre: string;
    apellido: string;
    email: string;
    emailVerified: Date;
    divisa: string;
    createdAt?: Date;
    updatedAt?: Date;
}

const userSchema = new mongoose.Schema<IUser>({
    nombre: { type : String, default : null },
    apellido: { type : String, default : null },
    email: { type : String, required : true, unique : true },
    emailVerified: { type : Date, default : null },
    divisa: { type : String, default : "CLP" },    
},{
    timestamps: true
})

const UserModel = mongoose.models.user || mongoose.model('user', userSchema)
export default UserModel;