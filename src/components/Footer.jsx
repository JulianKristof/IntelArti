import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor footer__fila">
        <p>
          intelArti · <Link to="/acerca">Acerca del proyecto</Link>
        </p>
        <Link to="/acerca#aviso">Aviso de uso responsable</Link>
      </div>
    </footer>
  );
}
