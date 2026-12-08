"use client";

import { useEffect, useState } from "react";

export default function RitualDiario() {
  const [secoes, setSecoes] = useState<any[]>([]);
  const [objetivos, setObjetivos] = useState<any[]>([]);
  const [ritualHoje, setRitualHoje] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const resSecoes = await fetch("http://localhost:3000/api/secoes");
      const resObjetivos = await fetch("http://localhost:3000/api/objetivos");

      const secoesData = await resSecoes.json();
      const objetivosData = await resObjetivos.json();

      setSecoes(secoesData);
      setObjetivos(objetivosData);

      const selecionados: any[] = [];

      for (const secao of secoesData) {
        const objDaSecao = objetivosData.filter(
          (o: any) => o.secaoId === secao.id && !o.concluido
        );

        if (objDaSecao.length > 0) {
          selecionados.push(objDaSecao[0]);
        }
      }

      setRitualHoje(selecionados.slice(0, 3));
    }

    load();
  }, []);

  async function concluirObjetivo(id: string) {
    await fetch(`http://localhost:3000/api/objetivos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ concluido: true }),
    });

    setRitualHoje((prev) => prev.filter((o) => o.id !== id));
  }

  async function adiarObjetivo(id: string) {
    setRitualHoje((prev) => prev.filter((o) => o.id !== id));
  }

  if (ritualHoje.length === 0) {
    return (
      <main className="p-10 space-y-4">
        <h1 className="text-3xl font-bold text-raiz">Ritual Diário</h1>
        <p className="text-raiz">Nenhum objetivo para hoje. Tudo concluído.</p>
      </main>
    );
  }

  const concluidos = objetivos.filter((o) => o.concluido).length;
  const total = objetivos.length;
  const percent = Math.round((concluidos / total) * 100);

  return (
    <main className="p-10 space-y-8">
      <h1 className="text-3xl font-bold text-raiz">Ritual Diário</h1>

      <p className="text-raiz">Uma prática simples para manter o percurso vivo.</p>

      {/* Progresso geral */}
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-raiz">Progresso Geral</h3>

        <div className="w-full h-4 raiz-placa overflow-hidden">
          <div
            className="h-full"
            style={{
              width: `${percent}%`,
              background: "rgba(120,180,120,0.9)",
            }}
          ></div>
        </div>

        <p className="text-raiz">
          {percent}% concluído ({concluidos}/{total})
        </p>
      </div>

      {/* Lista de objetivos */}
      <h3 className="text-xl font-semibold text-raiz">Objetivos de Hoje</h3>

      <ul className="flex flex-col gap-4">
        {ritualHoje.map((obj) => (
          <li key={obj.id} className="raiz-placa p-4">
            <strong className="text-raiz">{obj.nome}</strong>

            {obj.descricao && (
              <p className="text-raiz mt-2">{obj.descricao}</p>
            )}

            {obj.atividades && (
              <p className="text-raiz mt-2 text-sm">
                <strong>Atividades:</strong> {obj.atividades}
              </p>
            )}

            <div className="flex gap-4 mt-4">
              <button
                onClick={() => concluirObjetivo(obj.id)}
                className="raiz-botao"
              >
                Concluir
              </button>

              <button
                onClick={() => adiarObjetivo(obj.id)}
                className="raiz-botao-secondary"
              >
                Adiar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
