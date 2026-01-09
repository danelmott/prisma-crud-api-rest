import { prisma } from "../client.js";

export async function updateUser(id, data){
    try {
        //verificando que exista el usuario
        const existing = await prisma.user.findUnique({where: {id}});
        if(!existing){
            throw new Error("el usuario a editar no existe")
        }

        //retornando el usuario actualizado
        const userUpdate =  await prisma.user.update({
            where:{id},
            data
        })
        
        return userUpdate
    } 
    catch(error){
        throw error
    }
}