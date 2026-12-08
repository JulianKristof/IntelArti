
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App.jsx";

const renderEn = (ruta) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <App />
    </MemoryRouter>,
  );

const RUTAS = [
  ["/", "La inteligencia artificial explicada de forma sencilla."],
  ["/que-es-la-ia", "¿Qué es la inteligencia artificial?"],
  ["/como-aprende", "¿Cómo aprende una inteligencia artificial?"],
  ["/usos-cotidianos", "La IA en la vida cotidiana"],
  ["/etica-seguridad", "Ética, seguridad y uso responsable"],
  ["/glosario", "Glosario de inteligencia artificial"],
  ["/acerca", "Conoce el proyecto intelArti"],
];

describe("rutas", () => {
  test.each(RUTAS)("la ruta %s responde con su título", (ruta, titulo) => {
    renderEn(ruta);
    expect(screen.getByRole("heading", { level: 1, name: titulo })).toBeInTheDocument();
  });

  test("una ruta inexistente muestra 404 con enlace al inicio", () => {
    renderEn("/ruta-inexistente");
    expect(screen.getByText("Esta página no existe o cambió de lugar.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Volver al inicio" })).toHaveAttribute("href", "/");
  });
});

describe("navegación", () => {
  test.each(RUTAS)("la barra de navegación aparece en %s", (ruta) => {
    renderEn(ruta);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect(nav.querySelectorAll("a")).toHaveLength(6);
  });

  test("resalta la página actual", () => {
    renderEn("/glosario");
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect(nav.querySelector("[aria-current='page']")).toHaveTextContent("Glosario");
  });
});

describe("pantalla principal", () => {
  test("muestra los cinco apartados sin buscador por tema", () => {
    renderEn("/");
    expect(screen.getByRole("heading", { name: "Explora los temas principales" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Explorar apartado/ })).toHaveLength(5);
    expect(screen.queryByLabelText("Buscar un tema")).not.toBeInTheDocument();
  });

  test("muestra el dato del día y el aviso de uso responsable", () => {
    renderEn("/");
    expect(screen.getByText("Idea para recordar.")).toBeInTheDocument();
    expect(screen.getByText(/Este sitio es informativo y educativo/)).toBeInTheDocument();
  });
});

describe("glosario y contenido", () => {
  test("muestra conceptos sin sistema de búsqueda", () => {
    renderEn("/glosario");
    expect(screen.getAllByRole("term").length).toBeGreaterThan(10);
    expect(screen.queryByLabelText(/Buscar un término/)).not.toBeInTheDocument();
  });

  test.each(RUTAS.slice(1, 6))("%s presenta resumen y contenido sin apartado de fuentes", (ruta) => {
    renderEn(ruta);
    expect(screen.getByText("En resumen.")).toBeInTheDocument();
    expect(screen.getByText("Para recordar.")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /Fuentes consultadas/ })).not.toBeInTheDocument();
  });

  test("Acerca explica propósito, objetivos y tecnologías", () => {
    renderEn("/acerca");
    expect(screen.getByRole("heading", { name: "¿Por qué existe este proyecto?" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tecnologías utilizadas" })).toBeInTheDocument();
  });
});
