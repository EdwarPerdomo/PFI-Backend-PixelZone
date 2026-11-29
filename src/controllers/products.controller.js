import * as productsServices from "../services/products.services.js";

export const getAllProducts = async (req, res) => {    // Obtener todos los productos
    const productos = await productsServices.getAllProducts();
    res.json(productos);
};

export const getProductById = async (req, res) => {    // Obtener un producto por ID
    const producto = await productsServices.getProductById(req.params.id);

    if (!producto) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    res.json(producto);
};

export const createProduct = async (req, res) => { // Crear un producto

    const { title, price, description, category } = req.body || {};

    if (!title || price == null || !description || !category) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    if (
        typeof title !== "string" || !title.trim() ||
        typeof price !== "number" || !Number.isFinite(price) || price <= 0 ||
        typeof description !== "string" || !description.trim() ||
        typeof category !== "string" || !category.trim()
    ) {
        return res.status(400).json({
            mensaje: "Los datos del producto no son válidos"
        });
    }

    const producto = await productsServices.createProduct(req.body);
    res.status(201).json(producto);
};

export const deleteProduct = async (req, res) => {    // Eliminar un producto
    const producto = await productsServices.deleteProduct(req.params.id);

    if (!producto) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    res.status(200).json({ mensaje: "Producto eliminado correctamente" });
};