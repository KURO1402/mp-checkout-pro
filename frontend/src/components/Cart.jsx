import styles from "./Cart.module.css";

export default function Cart({ items, onEliminar, onPagar, loading }) {
  const total = items.reduce((acc, i) => acc + i.unit_price * i.quantity, 0);

  return (
    <div className={styles.cart}>
      <h2>🛒 Carrito</h2>

      {items.length === 0 ? (
        <p className={styles.empty}>Tu carrito está vacío</p>
      ) : (
        <>
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.id} className={styles.item}>
                <span className={styles.itemEmoji}>{item.emoji}</span>
                <div className={styles.itemInfo}>
                  <p>{item.title}</p>
                  <small>x{item.quantity} — ${(item.unit_price * item.quantity).toLocaleString("es-AR")}</small>
                </div>
                <button className={styles.remove} onClick={() => onEliminar(item.id)}>✕</button>
              </li>
            ))}
          </ul>

          <div className={styles.total}>
            Total: <strong>${total.toLocaleString("es-AR")}</strong>
          </div>

          <button className={styles.payBtn} onClick={onPagar} disabled={loading}>
            {loading ? "Procesando..." : "Pagar con Mercado Pago"}
          </button>
        </>
      )}
    </div>
  );
}
