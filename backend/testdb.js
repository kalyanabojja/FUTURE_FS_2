const mysql = require("mysql2/promise");

async function test() {
  try {
    const db = mysql.createPool({
      host: "127.0.0.1",
      port: 3307,
      user: "root",
      password: "",
      database: "crm",
    });
    const [rows] = await db.query("SELECT 1");
    console.log("Database connected!", rows);
  } catch (err) {
    console.error("DB Error:", err.message);
  }
}

test();