import * as productsModel from "../models/products.model.js";

export const getAllProducts = async () => {     // Obtener todos los productos
    return await productsModel.getAllProducts();
};

export const getProductById = async (id) => {   // Obtener un producto por ID
    return await productsModel.getProductById(id);
};

export const createProduct = async (producto) => {    // Crear un producto
    return await productsModel.createProduct(producto);
};

export const deleteProduct = async (id) => {    // Eliminar un producto
    return await productsModel.deleteProduct(id);
};