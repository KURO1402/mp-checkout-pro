import { useState } from "react";
import ProductCard from "../components/ProductCard";
import Cart from "../components/Cart";
import styles from "./Tienda.module.css";

const PRODUCTOS = [
  { id: "prod-1", emoji: "👟", title: "Zapatillas Runner X", description: "Zapatillas deportivas premium", unit_price: 150, currency_id: "ARS" },
  { id: "prod-2", emoji: "🎧", title: "Auriculares BT Pro", description: "Sonido envolvente inalámbrico", unit_price: 100, currency_id: "ARS" },
  { id: "prod-3", emoji: "⌚", title: "Smartwatch Elite", description: "Monitor de salud y GPS", unit_price: 200, currency_id: "ARS" },
  { id: "prod-4", emoji: "🎮", title: "Control Inalámbrico", description: "Compatible con PC y consolas", unit_price: 350, currency_id: "ARS" },
  { id: "prod-5", emoji: "📷", title: "Cámara Mirrorless", description: "Fotos y video 4K profesional", unit_price: 1500, currency_id: "ARS" },
  { id: "prod-6", emoji: "💻", title: "Teclado Mecánico", description: "Switches táctiles retroiluminados", unit_price: 1800, currency_id: "ARS" },
];

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export default function Tienda() {
  const [carrito, setCarrito] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const agregarProducto = (producto) => {
    setCarrito((prev) => {
      const existe = prev.find((i) => i.id === producto.id);
      if (existe) {
        return prev.map((i) => i.id === producto.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...producto, quantity: 1 }];
    });
  };

  const eliminarProducto = (id) => {
    setCarrito((prev) => prev.filter((i) => i.id !== id));
  };

  const pagar = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/crear-preferencia`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: carrito }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Error del servidor");

      // Redirigir al checkout de Mercado Pago
      // En desarrollo usar sandbox_init_point, en producción init_point
      window.location.href = data.sandbox_init_point;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span>🛍️</span>
          <h1>Mi Tienda</h1>
        </div>
        <p className={styles.tagline}>Checkout Pro con Mercado Pago</p>
      </header>

      <main className={styles.main}>
        <section className={styles.productos}>
          <h2>Productos</h2>
          <div className={styles.grid}>
            {PRODUCTOS.map((p) => (
              <ProductCard key={p.id} product={p} onAgregar={agregarProducto} />
            ))}
          </div>
        </section>

        <aside className={styles.sidebar}>
          {error && <div className={styles.error}>⚠️ {error}</div>}
          <Cart items={carrito} onEliminar={eliminarProducto} onPagar={pagar} loading={loading} />
        </aside>
      </main>
    </div>
  );
}
