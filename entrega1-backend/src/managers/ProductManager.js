import fs from 'fs/promises';

export default class ProductManager {
    constructor(path) {
        this.path = path;
    }

    async getProducts() {
        try {
            const data = await fs.readFile(this.path, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async addProduct(product) {
        const products = await this.getProducts();
        // Generar ID: si no hay productos, id es 1. Si hay, buscamos el último y sumamos 1.
        const id = products.length > 0 ? products[products.length - 1].id + 1 : 1;
        
        const newProduct = { id, ...product };
        products.push(newProduct);
        
        await fs.writeFile(this.path, JSON.stringify(products, null, '\t'));
        return newProduct;
    }

    async getProductById(id) {
        const products = await this.getProducts();
        return products.find(p => p.id == id);
    }

    async updateProduct(id, updates) {
        const products = await this.getProducts();
        const index = products.findIndex(p => p.id == id);
        if (index === -1) return null;

        // Pisamos los datos pero nos aseguramos que el ID no cambie
        products[index] = { ...products[index], ...updates, id: products[index].id };
        await fs.writeFile(this.path, JSON.stringify(products, null, '\t'));
        return products[index];
    }

    async deleteProduct(id) {
        const products = await this.getProducts();
        const filtered = products.filter(p => p.id != id);
        await fs.writeFile(this.path, JSON.stringify(filtered, null, '\t'));
    }
}