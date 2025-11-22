

// routes/usuarios.js
import { Router } from "express";
import { pool } from "../src/db.js";

const router = Router();

/* -----------------------------------------------------
   🔵 OBTENER TODOS LOS TÉCNICOS
----------------------------------------------------- */
router.get("/tecnicos", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, nombre FROM users WHERE rol = 'tecnico'"
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo técnicos" });
  }
});

export default router;


