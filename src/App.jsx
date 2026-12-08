import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
import Inicio from "./pages/Inicio.jsx";
import QueEsIA from "./pages/QueEsIA.jsx";
import ComoAprende from "./pages/ComoAprende.jsx";
import Usos from "./pages/Usos.jsx";
import Etica from "./pages/Etica.jsx";
import Glosario from "./pages/Glosario.jsx";
import Acerca from "./pages/Acerca.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";

/** Al cambiar de pantalla vuelve al inicio de la página (salvo enlaces con #ancla). */
function ScrollAlInicio() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <ScrollAlInicio />
      <NavBar />
      <main id="contenido" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/que-es-la-ia" element={<QueEsIA />} />
          <Route path="/como-aprende" element={<ComoAprende />} />
          <Route path="/usos-cotidianos" element={<Usos />} />
          <Route path="/etica-seguridad" element={<Etica />} />
          <Route path="/glosario" element={<Glosario />} />
          <Route path="/acerca" element={<Acerca />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
