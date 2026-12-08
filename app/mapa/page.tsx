import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function MapaRitual() {
  const secoes = await prisma.secao.findMany({
    include: {
      objetivos: true,
      competencias: true,
      passos: true,
    },
  });

  return (
    <main className="p-10 space-y-8">
      <h1 className="text-3xl font-bold text-raiz">Mapa Ritual</h1>

      <div
        className="grid gap-6"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        }}
      >
        {secoes.map((secao) => {
          let total = 0;
          let concluidos = 0;

          if (secao.id === "caule") {
            total = secao.objetivos.length;
            concluidos = secao.objetivos.filter((o) => o.concluido).length;
          }

          if (secao.id === "folha") {
            total = secao.competencias.length;
            concluidos = secao.competencias.filter((c) => c.concluido).length;
          }

          if (secao.id === "flor") {
            total = secao.passos.length;
            concluidos = secao.passos.filter((p) => p.concluido).length;
          }

          const percent = total === 0 ? 0 : Math.round((concluidos / total) * 100);

          return (
            <Link
              key={secao.id}
              href={`/curriculo/${secao.id}`}
              className="raiz-placa p-4 text-center block raiz-link"
            >
              <div className="text-4xl mb-2">
                {secao.icone ?? "🌱"}
              </div>

              <h3 className="text-xl font-semibold text-raiz">
                {secao.nome}
              </h3>

              <div className="w-full h-3 raiz-placa mt-3 overflow-hidden">
                <div
                  className="h-full"
                  style={{
                    width: `${percent}%`,
                    background: "rgba(120,180,120,0.9)",
                  }}
                ></div>
              </div>

              <p className="text-raiz mt-2">
                {percent}% ({concluidos}/{total})
              </p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
