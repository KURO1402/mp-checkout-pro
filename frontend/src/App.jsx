import { Routes, Route } from "react-router-dom";
import Tienda from "./pages/Tienda";
import Resultado from "./pages/Resultado";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Tienda />} />
      <Route path="/resultado" element={<Resultado />} />
    </Routes>
  );
}
