"use client";

import { ReactNode } from "react";

type RaizBlockProps = {
  titulo: string;
  descricao?: string;
  children?: ReactNode;
};

export default function RaizBlock({
  titulo,
  descricao,
  children,
}: RaizBlockProps) {
  return (
    <div className="raiz-block animar">
      <h3 className="raiz-block-titulo">{titulo}</h3>
      {descricao && <p className="raiz-block-descricao">{descricao}</p>}
      {children && <div className="raiz-block-conteudo">{children}</div>}
    </div>
  );
}


