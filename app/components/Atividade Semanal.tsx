"use client";

type AtividadeSemanalProps = {
  semana: string;
  descricao: string;
  icone: string; // ou ReactNode se usares ícones JSX
};

export default function AtividadeSemanal({
  semana,
  descricao,
  icone,
}: AtividadeSemanalProps) {
  return (
    <div className="atividade-semanal animar">
      <div className="atividade-icone">{icone}</div>

      <div className="atividade-conteudo">
        <p className="atividade-semana">{semana}</p>
        <p className="atividade-descricao">{descricao}</p>
      </div>
    </div>
  );
}

