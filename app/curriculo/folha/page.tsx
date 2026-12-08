import { prisma } from "@/lib/prisma";

export default async function FolhaPage() {
  const competencias = await prisma.competencia.findMany({
    where: { secaoId: "folha" },
    orderBy: { nome: "asc" }
  });

  return (
    <main className="p-10 space-y-6">
      <h1 className="text-3xl font-bold text-raiz">🍃 Folha</h1>

      <p className="text-raiz leading-relaxed">
        A Folha desenvolve competências transversais: comunicação, cooperação,
        autonomia, criatividade e pensamento crítico.
      </p>

      <ul className="flex flex-col gap-4">
        {competencias.map((comp) => (
          <li key={comp.id} className="raiz-placa p-4">
            <h3 className="text-xl font-semibold text-raiz">{comp.nome}</h3>
            <p className="text-raiz">{comp.descricao}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
