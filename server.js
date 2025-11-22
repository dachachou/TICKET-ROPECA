import express from "express";
import cors from "cors";




import usuariosRoutes from "./routes/usuarios.js";
import ticketsRouter from "./routes/tickets.js";
import dashboardRouter from "./routes/dashboard.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Servir archivos subidos
app.use("/uploads", express.static("uploads"));

// Rutas del sistema
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/tickets", ticketsRouter);
app.use("/api/dashboard", dashboardRouter);

app.listen(5001, () => {
  console.log("Servidor corriendo en puerto 5001");
});
