const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'St!@#20031901',
    database: 'product_db',
});


module.exports = db;