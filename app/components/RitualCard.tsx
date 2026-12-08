"use client";

import { ReactNode } from "react";

type RitualCardProps = {
  icone: ReactNode;
  titulo: string;
  texto: string;
  onClick?: () => void; // ← tipagem que elimina o erro
};

export default function RitualCard({
  icone,
  titulo,
  texto,
  onClick,
}: RitualCardProps) {
  return (
    <div className="ritual-card animar" onClick={onClick}>
      <div className="ritual-card-icone">{icone}</div>

      <div className="ritual-card-titulo">{titulo}</div>

      <div className="ritual-card-texto">{texto}</div>
    </div>
  );
}
