const db = require('../config/db');

const Product = {

    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM products');
        return rows;
    },

    getById: async (id) => {
        const [rows] = await db.query(
            'SELECT * FROM products WHERE id = ?',
            [id]
        );
        return rows[0];
    },

    create: async (body) => {
        const [result] = await db.query(
            'INSERT INTO products (name, category, price, qty) VALUES (?, ?, ?, ?)',
            [body.name, body.category, body.price, body.qty]
        );
        return result;
    },

    update: async (id, data) => {
        const [result] = await db.query(
            'UPDATE products SET name=?, category=?, price=?, qty=? WHERE id=?',
            [data.name, data.category, data.price, data.qty, id]
        );
        return result;
    },

    delete: async (id) => {
        const [result] = await db.query(
            'DELETE FROM products WHERE id=?',
            [id]
        );
        return result;
    }
};

module.exports = Product;