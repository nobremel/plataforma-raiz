"use client";

import { useState } from "react";

export default function PassoChecklist({ passos }) {
  const [estado, setEstado] = useState(
    passos.map(p => ({ id: p.id, concluido: p.concluido }))
  );

  async function toggle(id) {
    const atual = estado.find(p => p.id === id)?.concluido;

    setEstado(prev =>
      prev.map(p =>
        p.id === id ? { ...p, concluido: !atual } : p
      )
    );

    await fetch(`/api/passos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ concluido: !atual })
    });
  }

  return (
    <ul className="flex flex-col gap-4">
      {passos.map((passo) => (
        <li key={passo.id} className="raiz-placa p-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={estado.find(p => p.id === passo.id)?.concluido}
              onChange={() => toggle(passo.id)}
            />
            <span className="text-xl font-semibold text-raiz">
              {passo.titulo}
            </span>
          </label>

          <p className="text-raiz">{passo.descricao}</p>
        </li>
      ))}
    </ul>
  );
}
