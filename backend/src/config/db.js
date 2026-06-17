const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
  host: "127.0.0.1",
  port: 3307,
  user: "root",
  password: "",
  database: "crm",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = db;