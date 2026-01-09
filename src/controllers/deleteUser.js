import { deleteUser } from "../services/deleteUser.js";

export default async function deleteUserController(req,res){
    try {
        const id = parseInt(req.params.id);
        
        if(!id || typeof id !== "number"){
            return res.status(400).json({message: "ingresa un id valido"});
        }
        
        const usuarioEliminado = await deleteUser(id);
        
        if(usuarioEliminado){
            return res.status(200).json({message: "usuario eliminado correctamente"});
        }
    } 
    catch (error) {
        res.status(500).json({message: error.message})
    }
}