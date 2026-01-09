import express from 'express';
import 'dotenv/config';
import router from './routes/routeApi.js';
import notFoundMiddleware from './middlewares/notFound.js';

const app = express();

//MIDDLEWARE PARA PARSEAR BODY
app.use(express.json());

//RUTAS
app.use("/api",router);


//MIDDLEWARE PARA MANEJAR ERROR DE RUTAS NO ENCONTRADA
app.use(notFoundMiddleware);

app.listen(process.env.PORT, ()=>{
    console.log(`servidor corriendo en el puerto ${process.env.PORT}`);
})