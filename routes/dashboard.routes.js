

import { Router } from "express";
import {
  getResumenDashboard,
  getTicketsPorTecnico,
  getTicketsAtrasados,
  getPromedioResolucion,
  getAuditoria
} from "../src/controllers/dashboard.controller.js";

const router = Router();

// Rutas del dashboard
router.get("/resumen", getResumenDashboard);
router.get("/tickets-por-tecnico", getTicketsPorTecnico);
router.get("/atrasados/:dias", getTicketsAtrasados);
router.get("/promedio-resolucion", getPromedioResolucion);
router.get("/auditoria", getAuditoria);

export default router;

