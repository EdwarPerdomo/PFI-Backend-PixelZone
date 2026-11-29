import { Router } from "express";
import {
    getAllProducts,
    getProductById,
    createProduct,
    deleteProduct
} from "../controllers/products.controller.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = Router();                     // Creación del enrutador

router.get("/", getAllProducts);             // Obtener todos los productos
router.get("/:id", getProductById);          // Obtener un producto por ID
router.post("/create", authenticateToken, createProduct);    // Crear un producto
router.delete("/:id", authenticateToken, deleteProduct);    // Eliminar un producto

export default router;                       // Exportación de las rutas