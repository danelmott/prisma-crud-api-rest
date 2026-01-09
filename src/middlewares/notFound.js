

//como express funciona en cascada solo se activa si no se encuentra ninguna ruta del router
//se tiene que poner abajo del router por que en express el orden importa
export default function notFoundMiddleware(req,res){
    res.status(404).json({message: "not-found"})
}