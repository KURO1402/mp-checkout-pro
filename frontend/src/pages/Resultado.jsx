import { useSearchParams, Link } from "react-router-dom";
import styles from "./Resultado.module.css";

const CONFIG = {
  success: {
    emoji: "🎉",
    title: "¡Pago aprobado!",
    message: "Tu compra fue procesada con éxito. ¡Gracias por tu compra!",
    color: "#27ae60",
    bg: "#eafaf1",
  },
  failure: {
    emoji: "😔",
    title: "Pago rechazado",
    message: "No pudimos procesar tu pago. Por favor intentá de nuevo.",
    color: "#e74c3c",
    bg: "#fdecea",
  },
  pending: {
    emoji: "⏳",
    title: "Pago pendiente",
    message: "Tu pago está siendo procesado. Te notificaremos cuando esté confirmado.",
    color: "#f39c12",
    bg: "#fef9e7",
  },
};

export default function Resultado() {
  const [params] = useSearchParams();
  const status = params.get("status") || "pending";
  const cfg = CONFIG[status] || CONFIG.pending;

  // También podés leer: payment_id, merchant_order_id, preference_id
  const paymentId = params.get("payment_id");
  const merchantOrderId = params.get("merchant_order_id");

  return (
    <div className={styles.page}>
      <div className={styles.card} style={{ borderTop: `4px solid ${cfg.color}`, background: cfg.bg }}>
        <div className={styles.emoji}>{cfg.emoji}</div>
        <h1 style={{ color: cfg.color }}>{cfg.title}</h1>
        <p className={styles.message}>{cfg.message}</p>

        {paymentId && (
          <div className={styles.details}>
            {paymentId && <p>ID de pago: <code>{paymentId}</code></p>}
            {merchantOrderId && <p>Orden: <code>{merchantOrderId}</code></p>}
          </div>
        )}

        <Link to="/" className={styles.btn} style={{ background: cfg.color }}>
          Volver a la tienda
        </Link>
      </div>
    </div>
  );
}
