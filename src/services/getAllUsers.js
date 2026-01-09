import { prisma } from "../client.js"

export async function getAllUsers(){
    try {
        const users = await prisma.user.findMany();
        return users
    } 
    catch (error) {
        throw error
    }
}