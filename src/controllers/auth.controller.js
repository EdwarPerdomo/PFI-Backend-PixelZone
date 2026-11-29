import * as authServices from "../services/auth.services.js";

export const login = (req, res) => {  // Autenticación del usuario

    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).json({
            mensaje: "Email y contraseña requeridos"
        });
    }

    const usuario = authServices.login(email, password);

    if (!usuario) {
        return res.status(401).json({
            mensaje: "Credenciales incorrectas"
        });
    }

    res.status(200).json(usuario);
};