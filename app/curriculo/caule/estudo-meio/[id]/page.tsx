import { prisma } from "@/lib/prisma";
import { concluirObjetivo } from "@/app/actions/concluirObjetivo";
import Link from "next/link";

export default async function VerObjetivoEstudoMeioPage({ params }: { params: { id: string } }) {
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

      <h3 className="text-xl font-semibold text-raiz">{objetivo.nome}</h3>

      {objetivo.descricao && (
        <p className="text-raiz">{objetivo.descricao}</p>
      )}

      <p className="text-raiz">
        Estado: {objetivo.concluido ? "✔ Concluído" : "❌ Por concluir"}
      </p>

      {!objetivo.concluido && (
        <form action={concluirObjetivo}>
          <input type="hidden" name="id" value={objetivo.id} />
          <button className="raiz-botao">
            ✔ Concluir objetivo
          </button>
        </form>
      )}

      <Link
        href={`/curriculo/caule/estudo-meio/${objetivo.id}/atividades`}
        className="raiz-link block"
      >
        Ir para atividades →
      </Link>

      <Link
        href="/curriculo/caule/estudo-meio"
        className="raiz-link block"
      >
        Voltar a Estudo do Meio — CAULE
      </Link>
    </main>
  );
}
