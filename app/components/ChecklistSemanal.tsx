"use client";

export default function ChecklistSemanal({
  titulo,
  itens,
}: {
  titulo: string;
  itens: string[];
}) {
  return (
    <div className="checklist-semanal animar">
      <h4 className="checklist-titulo">{titulo}</h4>

      <ul className="checklist-lista">
        {itens.map((item, index) => (
          <li key={index} className="checklist-item">
            <span className="checklist-box">□</span>
            <span className="checklist-texto">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
