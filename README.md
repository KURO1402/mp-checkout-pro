# 🛍️ Mercado Pago Checkout Pro — Node + Express + React + Vite

Proyecto de prueba con Mercado Pago Checkout Pro.

## Estructura

```
mp-checkout-pro/
├── backend/       → Node.js + Express
└── frontend/      → React + Vite
```

---

## ⚙️ Configuración

### 1. Obtener credenciales
Entrá a https://www.mercadopago.com.ar/developers/panel/app y creá una aplicación.  
Necesitás:
- **Public Key** (para el frontend)
- **Access Token** (para el backend)

> Usá las credenciales de **prueba/sandbox** para desarrollo.

---

### 2. Backend

```bash
cd backend
npm install

# Copiar y completar variables de entorno
cp .env.example .env
# Editá .env con tu Access Token

npm run dev
```

El servidor corre en `http://localhost:3001`

**Variables de entorno (`backend/.env`):**
```
MP_ACCESS_TOKEN=TEST-xxxx-xxxx-xxxx   # Tu Access Token de prueba
PORT=3001
FRONTEND_URL=http://localhost:5173
BACKEND_URL=https://tu-dominio.com    # Solo para webhooks en producción
```

---

### 3. Frontend

```bash
cd frontend
npm install

# Copiar y completar variables de entorno
cp .env.example .env
# Editá .env con tu Public Key

npm run dev
```

El frontend corre en `http://localhost:5173`

**Variables de entorno (`frontend/.env`):**
```
VITE_MP_PUBLIC_KEY=TEST-xxxx-xxxx-xxxx   # Tu Public Key de prueba
VITE_API_URL=http://localhost:3001
```

---

## 🔁 Flujo de Checkout Pro

```
Usuario → Agrega productos → Click "Pagar"
  → Frontend llama POST /crear-preferencia
  → Backend crea preferencia en Mercado Pago
  → Backend devuelve { sandbox_init_point }
  → Frontend redirige al checkout de MP
  → Usuario paga en MP
  → MP redirige a /resultado?status=success|failure|pending
  → MP envía webhook POST /webhook (notificación IPN)
```

---

## 🧪 Tarjetas de prueba

| Resultado | Número | CVV | Vencimiento |
|-----------|--------|-----|-------------|
| ✅ Aprobado | 5031 7557 3453 0604 | 123 | 11/25 |
| ❌ Rechazado | 4000 0000 0000 0002 | 123 | 11/25 |
| ⏳ Pendiente | 4000 0000 0000 0089 | 123 | 11/25 |

> Usá cualquier nombre como titular y DNI 12345678.

---

## 📡 Endpoints del Backend

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Health check |
| POST | `/crear-preferencia` | Crea preferencia de pago |
| POST | `/webhook` | Recibe notificaciones IPN |

### Body para `/crear-preferencia`

```json
{
  "items": [
    {
      "id": "prod-1",
      "title": "Producto de prueba",
      "description": "Descripción opcional",
      "quantity": 1,
      "unit_price": 1000,
      "currency_id": "ARS"
    }
  ],
  "payer": {
    "email": "test_user@testuser.com"
  }
}
```

---

## 🌍 Monedas por país

Cambiá `currency_id` en el backend (`index.js`) según tu país:

| País | currency_id |
|------|-------------|
| Argentina | ARS |
| México | MXN |
| Colombia | COP |
| Chile | CLP |
| Perú | PEN |
| Brasil | BRL |

---

## 🚀 Producción

1. Reemplazá las credenciales de prueba por las de **producción**
2. En `pagar()` del frontend, cambiá `sandbox_init_point` por `init_point`
3. Configurá `BACKEND_URL` con tu dominio real para los webhooks
