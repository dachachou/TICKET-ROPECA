// routes/tickets.js
import { Router } from "express";
import { pool } from "../src/db.js";

const router = Router();

/* -----------------------------------------------------
   🔵 CREAR UN TICKET (AJUSTADO A CrearTicketPage.jsx)
----------------------------------------------------- */
router.post("/", async (req, res) => {
  const { titulo, descripcion, prioridad } = req.body;

  if (!titulo || !descripcion || !prioridad) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO tickets (titulo, descripcion, prioridad, estado, usuario_id, fecha_creacion, fecha_actualizacion)
       VALUES (?, ?, ?, 'pendiente', NULL, NOW(), NOW())`,
      [titulo, descripcion, prioridad]
    );

    res.json({
      message: "Ticket creado correctamente",
      ticketId: result.insertId
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creando ticket" });
  }
});





/* -----------------------------------------------------
   🔵 ACTUALIZAR UN TICKET (SUPERVISOR)
----------------------------------------------------- */
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion, prioridad } = req.body;

  try {
    await pool.query(
      `UPDATE tickets 
       SET titulo = ?, descripcion = ?, prioridad = ?, fecha_actualizacion = NOW()
       WHERE id = ?`,
      [titulo, descripcion, prioridad, id]
    );

    res.json({ message: "Ticket actualizado correctamente" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error actualizando ticket" });
  }
});





/* -----------------------------------------------------
   🔵 ELIMINAR UN TICKET (SUPERVISOR)
----------------------------------------------------- */
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM tickets WHERE id = ?", [id]);

    res.json({ message: "Ticket eliminado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error eliminando ticket" });
  }
});









/* -----------------------------------------------------
   🔵 OBTENER TODOS LOS TICKETS
----------------------------------------------------- */
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM tickets ORDER BY fecha_creacion DESC");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo los tickets" });
  }
});


/* -----------------------------------------------------
   🔵 TICKETS ASIGNADOS A UN TÉCNICO
----------------------------------------------------- */
router.get("/asignados/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query(
      `SELECT 
        t.id,
        t.titulo,
        t.descripcion,
        t.prioridad,
        t.estado,
        t.fecha_creacion,
        t.fecha_actualizacion,
        u.nombre AS usuario
      FROM tickets t
      LEFT JOIN users u ON t.usuario_id = u.id
      WHERE t.tecnico_id = ?`,
      [id]
    );

    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo tickets del técnico" });
  }
});



router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM tickets WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Ticket no encontrado" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo ticket" });
  }
});



router.get("/:id/comentarios", async (req, res) => {
  const { id } = req.params;

  try {
    // En el futuro cambiar por SELECT real
    res.json([]);  
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo comentarios" });
  }
});

router.get("/:id/adjuntos", async (req, res) => {
  const { id } = req.params;

  try {
    // En el futuro cambiar por SELECT real
    res.json([]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo adjuntos" });
  }
});






/* -----------------------------------------------------
   🔵 AGREGAR COMENTARIO A UN TICKET
----------------------------------------------------- */
router.post("/:id/comentario", async (req, res) => {
  const { id } = req.params;
  const { comentario, autor } = req.body;

  try {
    await pool.query(
      `INSERT INTO auditoria (ticket_id, cambio, comentario)
       VALUES (?, ?, ?)`,
      [id, `Comentario de ${autor}`, comentario]
    );

    res.json({ message: "Comentario agregado correctamente" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error guardando comentario" });
  }
});







/* -----------------------------------------------------
   🔵 OBTENER UN TICKET POR ID  (NECESARIO PARA EL MODAL)
----------------------------------------------------- */
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM tickets WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Ticket no encontrado" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo ticket" });
  }
});










/* -----------------------------------------------------
   🔵 CAMBIAR ESTADO DEL TICKET
----------------------------------------------------- */
router.put("/:id/estado", async (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  try {
    await pool.query(
      "UPDATE tickets SET estado = ?, fecha_actualizacion = NOW() WHERE id = ?",
      [estado, id]
    );

    const [rows] = await pool.query("SELECT * FROM tickets WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Ticket no encontrado" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error cambiando estado del ticket" });
  }
});



/* -----------------------------------------------------
   🔵 OBTENER TICKETS PENDIENTES (SUPERVISOR)
----------------------------------------------------- */
router.get("/pendientes", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT t.*, 
              u.nombre AS usuario 
       FROM tickets t
       LEFT JOIN users u ON t.usuario_id = u.id
       WHERE t.tecnico_id IS NULL
       ORDER BY t.fecha_creacion DESC`
    );

    res.json(rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo tickets pendientes" });
  }
});


/* -----------------------------------------------------
   🔵 ASIGNAR TICKET A UN TÉCNICO (SUPERVISOR)
----------------------------------------------------- */
router.put("/:id/asignar", async (req, res) => {
  const { id } = req.params;
  const { tecnico_id } = req.body;

  if (!tecnico_id) {
    return res.status(400).json({ error: "El tecnico_id es obligatorio" });
  }

  try {
    await pool.query(
      "UPDATE tickets SET tecnico_id = ?, estado = 'asignado', fecha_actualizacion = NOW() WHERE id = ?",
      [tecnico_id, id]
    );

    const [rows] = await pool.query("SELECT * FROM tickets WHERE id = ?", [id]);

    res.json({
      message: "Ticket asignado correctamente",
      ticket: rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error asignando ticket al técnico" });
  }
});




/* -----------------------------------------------------
   🔵 OBTENER AUDITORÍA DEL TICKET
----------------------------------------------------- */
router.get("/:id/auditoria", async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query(
      `SELECT * FROM auditoria 
       WHERE ticket_id = ?
       ORDER BY fecha DESC`,
      [id]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error obteniendo auditoría" });
  }
});


/* -----------------------------------------------------
   🔵 CAMBIAR ESTADO DEL TICKET
----------------------------------------------------- */
router.put("/:id/estado", async (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  try {
    await pool.query(
      "UPDATE tickets SET estado = ?, fecha_actualizacion = NOW() WHERE id = ?",
      [estado, id]
    );

    // 🔵 Registrar auditoría
    await pool.query(
      `INSERT INTO auditoria (ticket_id, cambio, estado_nuevo)
       VALUES (?, 'Cambio de estado', ?)`,
      [id, estado]
    );

    const [rows] = await pool.query("SELECT * FROM tickets WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Ticket no encontrado" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error cambiando estado del ticket" });
  }
});


/* -----------------------------------------------------
   🔵 ASIGNAR TÉCNICO A UN TICKET
----------------------------------------------------- */
router.put("/:id/asignar", async (req, res) => {
  const { id } = req.params;
  const { tecnico_id } = req.body;

  try {
    await pool.query(
      `UPDATE tickets SET tecnico_id = ?, estado = 'Asignado', fecha_actualizacion = NOW()
       WHERE id = ?`,
      [tecnico_id, id]
    );

    // 🔵 Auditoría
    await pool.query(
      `INSERT INTO auditoria (ticket_id, cambio, tecnico_nuevo)
       VALUES (?, 'Asignación de técnico', ?)`,
      [id, tecnico_id]
    );

    res.json({ message: "Técnico asignado correctamente" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error asignando técnico" });
  }
});






export default router;
