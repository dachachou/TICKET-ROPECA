

import { pool } from "../db.js";

// ✅ 1. Resumen general del dashboard
export const getResumenDashboard = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM vw_dashboard_resumen");
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ 2. Tickets por técnico
export const getTicketsPorTecnico = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM vw_tecnico_tickets");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ 3. Tickets atrasados (más de X días)
export const getTicketsAtrasados = async (req, res) => {
  const { dias } = req.params;
  try {
    const [rows] = await pool.query("CALL sp_tickets_atrasados(?)", [dias]);
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ 4. Tiempo promedio de resolución
export const getPromedioResolucion = async (req, res) => {
  try {
    const [rows] = await pool.query("CALL sp_tiempo_promedio_resolucion()");
    res.json(rows[0][0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ 5. Auditoría completa
export const getAuditoria = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM vw_auditoria_detalle ORDER BY fecha DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
