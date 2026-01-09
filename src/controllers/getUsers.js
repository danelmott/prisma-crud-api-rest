import { getAllUsers } from "../services/getAllUsers.js";


export default async function getUsersController(req,res){
    try{
        const users = await getAllUsers();
        res.status(200).json({usuarios: users});
    }

    catch(error){
        res.status(500).json({message: error.message});
    }
};

