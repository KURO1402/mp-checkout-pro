import styles from "./ProductCard.module.css";

export default function ProductCard({ product, onAgregar }) {
  return (
    <div className={styles.card}>
      <div className={styles.emoji}>{product.emoji}</div>
      <div className={styles.info}>
        <h3>{product.title}</h3>
        <p className={styles.desc}>{product.description}</p>
        <p className={styles.price}>S/. {product.unit_price.toLocaleString("es-AR")}</p>
      </div>
      <button className={styles.btn} onClick={() => onAgregar(product)}>
        + Agregar
      </button>
    </div>
  );
}
