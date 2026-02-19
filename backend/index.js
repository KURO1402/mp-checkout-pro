require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MercadoPagoConfig, Preference } = require("mercadopago");

const app = express();
const PORT = process.env.PORT || 3001;

// Configurar Mercado Pago
const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN,
});

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());

// ─── Ruta de prueba ───────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "API Mercado Pago Checkout Pro funcionando ✅" });
});

// ─── Crear preferencia de pago ───────────────────────────────────
app.post("/crear-preferencia", async (req, res) => {
  try {
    const { items, payer } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Se requiere al menos un item" });
    }

    const preference = new Preference(client);

    const body = {
      items: items.map((item) => ({
        id: item.id || String(Math.random()),
        title: item.title,
        description: item.description || "",
        quantity: item.quantity || 1,
        unit_price: Number(item.unit_price),
        currency_id: item.currency_id || "ARS", // Cambiar según tu país: MXN, CLP, COP, etc.
      })),
      payer: payer || {},
      back_urls: {
        success: `${process.env.FRONTEND_URL}/resultado?status=success`,
        failure: `${process.env.FRONTEND_URL}/resultado?status=failure`,
        pending: `${process.env.FRONTEND_URL}/resultado?status=pending`,
      },
      // auto_return solo funciona con URLs públicas (no localhost)
      // Descomenta en producción:
      // auto_return: "approved",
      notification_url: `${process.env.BACKEND_URL || "https://tu-dominio.com"}/webhook`,
      statement_descriptor: "Mi Tienda",
      external_reference: `orden-${Date.now()}`,
    };

    const result = await preference.create({ body });

    res.json({
      id: result.id,
      init_point: result.init_point,         // URL producción
      sandbox_init_point: result.sandbox_init_point, // URL sandbox
    });
  } catch (error) {
    console.error("Error al crear preferencia:", error);
    res.status(500).json({ error: "Error al crear la preferencia de pago", detail: error.message });
  }
});

// ─── Webhook para notificaciones IPN ─────────────────────────────
app.post("/webhook", (req, res) => {
  const { type, data } = req.body;

  console.log("📩 Webhook recibido:", { type, data });

  // Aquí puedes manejar los diferentes tipos de notificaciones:
  // payment, merchant_order, plan, subscription, etc.
  if (type === "payment") {
    console.log(`💳 Pago recibido con ID: ${data.id}`);
    // TODO: consultar el pago con la API de MP y actualizar tu BD
  }

  res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});