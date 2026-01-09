

export default function methodNotAllowed(methods){
    
    //conertimos el parametro a string en caso que sea un array
    const allowMethodsString = Array.isArray(methods) ?
    methods.join(', '):
    methods
    
    //retornando funcion la cual retornara la respuesta 405
    //si el metodo no es el correcto
    return (req,res) =>{
        //1 establecemos el header obligatorio
        res.setHeader("allow",methods);
        
        //2 enviamos la respuesta de error
        res.status(405).json({
            message: `method not allowed`
        })
    }
    
}