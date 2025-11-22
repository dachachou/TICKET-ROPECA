

import express from "express";
import cors from "cors";
import dashboardRoutes from "./routes/dashboard.routes.js";

const app = express();
app.use(cors());
app.use(express.json());


// Rutas del dashboard
app.use("/api/dashboard", dashboardRoutes);

export default app;
