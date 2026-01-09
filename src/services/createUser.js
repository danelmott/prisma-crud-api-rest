import { prisma } from "../client.js";

export async function createUser(data){
    try{
        //verfica que el usuario a agregar no exista
        const existing = await prisma.user.findUnique({ where: { email: data.email } });
        if (existing) {
            throw new Error("El email ya existe");
        }
        //creando usuario
        const user = await prisma.user.create({ data });
        return user;
    }
    catch(error){
        throw error
    }
}