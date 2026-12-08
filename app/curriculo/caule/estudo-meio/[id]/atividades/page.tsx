import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AtividadesEstudoMeioPage({ params }: { params: { id: string } }) {
  const objetivo = await prisma.objetivo.findUnique({
    where: { id: params.id },
  });

  if (!objetivo) {
    return <p className="text-raiz">Objetivo não encontrado.</p>;
  }

  return (
    <main className="p-10 space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-raiz">Currículo Mundo Raiz</h1>
        <p className="text-lg italic text-raiz">Um território vivo de aprendizagem</p>
      </header>

      <h2 className="text-2xl font-bold text-raiz">Estudo do Meio — CAULE</h2>

      <p className="text-raiz">
        <strong>Atividades —</strong> {objetivo.descricao}
      </p>

      <table className="w-full border-collapse raiz-tabela">
        <thead>
          <tr>
            <th className="raiz-celula">Descrição</th>
            <th className="raiz-celula">Suporte</th>
            <th className="raiz-celula">Estado</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="raiz-celula"></td>
            <td className="raiz-celula"></td>
            <td className="raiz-celula text-center">
              <input type="checkbox" />
            </td>
          </tr>
          <tr>
            <td className="raiz-celula"></td>
            <td className="raiz-celula"></td>
            <td className="raiz-celula text-center">
              <input type="checkbox" />
            </td>
          </tr>
        </tbody>
      </table>

      <Link
        href={`/curriculo/caule/estudo-meio/${objetivo.id}`}
        className="raiz-link block"
      >
        Voltar ao objetivo →
      </Link>
    </main>
  );
}
