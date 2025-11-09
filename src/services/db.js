const mysql = require('mysql2');

const setting = {
    connectionLimit: 10,
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'furniture',
    dateStrings: true
};

const pool = mysql.createPool(setting);

module.exports = pool;