import { Router } from "express";
import { login } from "../controllers/auth.controller.js";

const router = Router();                // Creación del enrutador

router.post("/login", login);           // Autenticación del usuario

export default router;                  // Exportación de las rutas
