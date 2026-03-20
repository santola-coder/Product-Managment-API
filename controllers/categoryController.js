

const Category = require('../models/categoryModel');

const getAllCategories = async (req, res) => {
    try {
        const data = await Category.getAll();
        res.json(data);
        console.log("Data had been raload ", data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getCategoryById = async (req, res) => {
    try {
        const data = await Category.getById(req.params.id);
        if (!data) {
            return res.status(404).json({ message: 'Not found' });
        }
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const createCategory = async (req, res) => {
    try {
        const result = await Category.create(req.body);
        res.json({ message: 'Created', id: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const updateCategory = async (req, res) => {
    try {
        await Category.update(req.params.id, req.body);
        res.json({ message: 'Updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const deleteCategory = async (req, res) => {
    try {
        await Category.delete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};