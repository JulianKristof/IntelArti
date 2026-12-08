import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

const ENLACES = [
  { ruta: "/", texto: "Inicio" },
  { ruta: "/que-es-la-ia", texto: "Qué es la IA" },
  { ruta: "/como-aprende", texto: "Cómo aprende" },
  { ruta: "/usos-cotidianos", texto: "Usos cotidianos" },
  { ruta: "/etica-seguridad", texto: "Ética y seguridad" },
  { ruta: "/glosario", texto: "Glosario" },
];

export default function NavBar() {
  const [abierto, setAbierto] = useState(false);

  // Escape cierra el menú móvil.
  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("keydown", alTeclear);
    return () => document.removeEventListener("keydown", alTeclear);
  }, [abierto]);

  return (
    <header className="navbar">
      <div className="contenedor navbar__fila">
        <Link to="/" className="logo" onClick={() => setAbierto(false)}>
          <span className="logo__marca" aria-hidden="true" />
          intelArti
        </Link>

        <button
          type="button"
          className="navbar__boton"
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? "✕ Cerrar" : "≡ Menú"}
        </button>

        <nav aria-label="Principal" id="menu-principal" className={abierto ? "menu menu--abierto" : "menu"}>
          <ul>
            {ENLACES.map((e) => (
              <li key={e.ruta}>
                <NavLink to={e.ruta} end onClick={() => setAbierto(false)}>
                  {e.texto}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
