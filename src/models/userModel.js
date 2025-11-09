// Load the mysql2 connection pool from db.js
const pool = require('../services/db');

// Select All Users
module.exports.selectAllUsers = (callback) => {
    const SQLSTATMENT = `
        SELECT * FROM user;
    `;
    pool.query(SQLSTATMENT, callback);
};

// Select User by ID
module.exports.selectUserById = (data, callback) => {
    const SQLSTATMENT = `
        SELECT * FROM user
        WHERE userid = ?;
    `;
    const VALUES = [data.userid];

    pool.query(SQLSTATMENT, VALUES, callback);
};

// Insert New User
module.exports.insertNewUser = (data, callback) => {
    const SQLSTATMENT = `
        INSERT INTO user (username, email, role, password)
        VALUES (?,?,?,?);
    `;
    const VALUES = [data.username, data.email, data.role, data.password];

    pool.query(SQLSTATMENT, VALUES, callback);
};

// Update User by ID
module.exports.updateUserById = (data, callback) => {
    const SQLSTATMENT = `
        UPDATE user
        SET email = ?, password = ?
        WHERE userid = ?;
    `;
    const VALUES = [data.email, data.password, data.userid];

    pool.query(SQLSTATMENT, VALUES, callback);
};

// Delete User by ID
module.exports.deleteUserById = (data, callback) => {
    const SQLSTATMENT = `
        DELETE FROM user
        WHERE userid = ?;
    `;
    const VALUES = [data.userid];

    pool.query(SQLSTATMENT, VALUES, callback);
};
