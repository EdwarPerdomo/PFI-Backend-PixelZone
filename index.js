import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import productsRoutes from "./src/routes/products.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import { errorHandler } from "./src/middlewares/error.middleware.js";
import { fileURLToPath } from "node:url";

dotenv.config();                                                                         // Variables de entorno
const app = express();                                                                   // Creación del servidor
const PORT = process.env.PORT || 3000;
app.use(cors());                                                                         // Configuración de middlewares
app.use(bodyParser.json());
const publicPath = fileURLToPath(new URL("./public/", import.meta.url));
app.use(express.static(publicPath));
app.use("/api/products", productsRoutes);                                                // Rutas de productos
app.use("/auth", authRoutes);                                                            // Rutas de autenticación
app.use((req, res) => {                                                                  // Manejo de rutas no encontradas
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});
app.use(errorHandler);                                                                    // Manejo centralizado de errores
app.listen(PORT, () => {                                                                  // Inicio del servidor
    console.log(`Servidor funcionando en el puerto ${PORT}`);
});
