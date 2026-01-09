import { getUserById } from "../services/getUserById.js";


export default async function getUserController(req,res){
    try {
        const id = parseInt(req.params.id);
        
        //primera validacion para el id
        if(!id || typeof id !== "number"){
            return res.status(400).json({message: "ingresa un id valido"});
        }
        
        const user = await getUserById(id);
        res.status(200).json({usuario: user});
    }  
    catch (error) {
        res.status(500).json({message: error.message});
    }
}