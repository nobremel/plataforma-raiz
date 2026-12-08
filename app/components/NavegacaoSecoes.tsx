"use client";

export default function NavegacaoSecoes({ anterior, seguinte }) {
  return (
    <div className="nav-secoes">
      {anterior && (
        <a href={`#${anterior.id}`} className="nav-botao">
          ⬅️ {anterior.label}
        </a>
      )}

      {seguinte && (
        <a href={`#${seguinte.id}`} className="nav-botao">
          {seguinte.label} ➡️
        </a>
      )}
    </div>
  );
}
