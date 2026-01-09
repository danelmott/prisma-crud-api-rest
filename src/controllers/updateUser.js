import { updateUser } from "../services/updateUser.js";


export default async function updateUserController(req,res){
    try {
        const id = parseInt(req.params.id);
        const body = req.body;
        
        //validaciones
        if(!id || typeof id !== "number"){
            return res.status(400).json({message: "ingresa un id valido"});
        }
        if(!body){
            return res.status(400).json({message: "¡peticion invalida!, hace falta el body"})
        }
        if(!body.email || !body.name){
            return res.status(400).json({message: "¡campos faltantes!, verifica que hayas incluido el email y el nombre del usuario"})
        }
        
        const updatedUser = await updateUser(id, body);
        res.status(200).json({usuario: updatedUser});
    } 
    catch (error){
        res.status(500).json({message: error.message});
    }
}