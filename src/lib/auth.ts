import { MongoDBAdapter } from "@auth/mongodb-adapter"
import NextAuth from "next-auth"
import Resend from "next-auth/providers/resend"
import client from "./mongodb-client"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: MongoDBAdapter(client),
  providers: [
    Resend({
      from: "Generar factura <onboarding@resend.dev>"
    })
  ],
  pages : {
    error: "/login",
    verifyRequest : "/verif-email",
    signIn: "/login"
  }
})