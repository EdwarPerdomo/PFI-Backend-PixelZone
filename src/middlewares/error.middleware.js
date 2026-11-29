export const errorHandler = (error, req, res, next) => { // Manejo centralizado de errores

    if (res.headersSent) {
        return next(error);
    }

    // Validación de JSON incorrecto
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            mensaje: "Formato JSON inválido"
        });
    }

    // Registro del error en consola
    console.error(error);

    // Manejo de errores internos del servidor
    res.status(500).json({
        mensaje: "Error interno del servidor"
    });
};