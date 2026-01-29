import express from 'express';
import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';

const app = express();
const PORT = 8080;

// Configuración de Middlewares (IMPORTANTE: Siempre antes de las rutas)
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// Manejador de errores global (por si algo falla, que no te mande el HTML feo)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send({ status: 'error', message: 'Algo salió mal en el servidor' });
});

app.listen(PORT, () => {
    console.log(`Servidor activo en puerto ${PORT}`);
});