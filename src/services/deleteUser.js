import { prisma } from "../client.js";

export async function deleteUser (id) {
    try {
        //verficando que el usuario exista
        const existing = await prisma.user.findUnique({where: {id}})
        
        if(!existing){
            throw new Error("el usuario a eliminar no existe");
        }
        //eliminando usuario
        const deleteUser = await prisma.user.delete({where: {id}});
        return deleteUser
    } 
    catch(error){
        throw error
    }
};
