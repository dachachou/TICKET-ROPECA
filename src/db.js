import mysql from "mysql2/promise";
// src/db.js



export const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "grp_tickets_system",
});

