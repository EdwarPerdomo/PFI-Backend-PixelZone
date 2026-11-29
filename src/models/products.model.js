import db from "../config/firebase.config.js";

const coleccion = db.collection("products");

export const getAllProducts = async () => {     // Obtener todos los productos
    const resultado = await coleccion.get();

    return resultado.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }));
};

export const getProductById = async (id) => {   // Obtener un producto por ID
    const producto = await coleccion.doc(id).get();

    if (!producto.exists) return null;

    return {
        ...producto.data(),
        id: producto.id
    };
};

export const createProduct = async (producto) => {    // Crear un producto
    const resultado = await coleccion.add(producto);

    return {
        ...producto,
        id: resultado.id
    };
};

export const deleteProduct = async (id) => {    // Eliminar un producto
    const producto = coleccion.doc(id);
    const resultado = await producto.get();

    if (!resultado.exists) return null;

    await producto.delete();

    return { id };
};