const { Sequelize } = require("sequelize");

// Koneksi ke database MySQL lokal ('notes_db') dengan user 'root' tanpa password
const sequelize = new Sequelize("notes_db", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false, // Set to true to see SQL queries
});

module.exports = sequelize;
