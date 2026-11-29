import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {  // Autenticación del token

    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({
            mensaje: "Token requerido"
        });
    }

    const token = authorization.split(" ")[1];

    try {
        const usuario = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = usuario;

        next();

    } catch (error) {
        return res.status(401).json({
            mensaje: "Token inválido o expirado"
        });
    }
};