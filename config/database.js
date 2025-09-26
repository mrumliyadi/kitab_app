const mysql = require('mysql2/promise');

const dbConfig = {
  host: 'localhost',
  user: 'root', // Sesuaikan dengan username MySQL Anda
  password: 'BelajarMysql#1', // Sesuaikan dengan password MySQL Anda
  database: 'db_kitab',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

module.exports = pool;