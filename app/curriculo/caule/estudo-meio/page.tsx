import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function EstudoMeioPage() {
  const objetivos = await prisma.objetivo.findMany({
    where: { disciplina: "estudo-meio" },
    orderBy: { id: "asc" },
  });

  return (
    <main className="p-10 space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-raiz">Currículo Mundo Raiz</h1>
        <p className="text-lg italic text-raiz">Um território vivo de aprendizagem</p>
      </header>

      <h2 className="text-2xl font-bold text-raiz">Estudo do Meio — CAULE</h2>
      <p className="text-raiz">
        Objetivos das Aprendizagens Essenciais (versão Mundo Raiz)
      </p>

      <ul className="space-y-4">
        {objetivos.map((obj) => (
          <li key={obj.id} className="raiz-placa p-4">
            <h3 className="text-xl font-semibold text-raiz">{obj.nome}</h3>

            <Link
              href={`/curriculo/caule/estudo-meio/${obj.id}`}
              className="raiz-link block"
            >
              Ver objetivo →
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
