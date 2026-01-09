import { prisma } from "../client.js";


export async function getUserById(id){
    try {
        //verficando que el id exista
        const existing = await prisma.user.findUnique({ where:{id}});
        if(!existing){
            throw new Error("el usuario no existe en la base de datos");
        }
        //retonnado usuario existente
        return existing;
    } 
    catch (error) {
        throw error
    }
} 