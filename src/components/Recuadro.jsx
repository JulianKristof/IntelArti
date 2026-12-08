/** Recuadro de texto: tipo "resumen" (verde petróleo) o "recuerda" / "dato" (terracota). */
export default function Recuadro({ tipo = "recuerda", titulo, id, children }) {
  return (
    <aside className={`recuadro recuadro--${tipo}`} id={id}>
      <p>
        <strong>{titulo}.</strong> {children}
      </p>
    </aside>
  );
}
