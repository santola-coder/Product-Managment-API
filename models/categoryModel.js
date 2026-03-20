const db = require('../config/db');


// create get all category of product 

const Category = {

    getAll: async (req,res) => {
        
        const [rows] = await db.query('SELECT * FROM category');
        console.log(rows);

        return rows;
    }
}


exports.modules = Category;