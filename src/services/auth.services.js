import jwt from "jsonwebtoken";

export const login = (email, password) => {  // Autenticación del usuario

    if (email !== process.env.AUTH_EMAIL ||
        password !== process.env.AUTH_PASSWORD) {
        return null;
    }

    const token = jwt.sign(
        { email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );

    return { token };
};