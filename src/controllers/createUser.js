import { createUser } from "../services/createUser.js";


export default async function createuserController(req,res){
    try {
        const body = req.body;
        if(!body){
            return res.status(400).json({message: "¡peticion invalida! hace falta el body"});
        }
        if(!body.name || !body.email){
            return res.status(400).json({message: "¡campos faltantes! verifica que hayas incluido el nombre y el email del usuario"});
        }
        
        const newUser = await createUser(body);
        if(newUser){
            return res.status(201).json({message: "usuario creado correctamente", user: newUser});
        }
    
    } 
    catch(error){
        res.status(500).json({message: error.message});
    }
}
