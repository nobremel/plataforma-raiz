import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { eliminarFruto } from "../actions";

export default async function ConfirmarEliminarPage({ params }: { params: { id: string } }) {
  const fruto = await prisma.fruto.findUnique({
    where: { id: params.id }
  });

  if (!fruto) {
    return (
      <main className="raiz-placa p-10 space-y-6">
        <h1 className="text-2xl font-bold text-raiz">Fruto não encontrado</h1>
        <Link href="/fruto" className="raiz-link block mt-4">
          Voltar ao portefólio →
        </Link>
      </main>
    );
  }

  return (
    <main className="raiz-placa p-10 space-y-6">
      <Link href={`/fruto/${fruto.id}`} className="raiz-link block">
        ← Voltar ao fruto
      </Link>

      <h1 className="text-3xl font-bold text-raiz">Eliminar Fruto</h1>

      <p className="text-raiz">
        Tens a certeza que queres eliminar o fruto <strong>{fruto.titulo}</strong>?
      </p>

      <p className="text-raiz">
        Esta ação é permanente e não pode ser desfeita.
      </p>

      <div className="flex gap-4 pt-4">
        <form action={eliminarFruto}>
          <input type="hidden" name="id" value={fruto.id} />
          <button type="submit" className="raiz-botao-danger">
            ✔ Sim, eliminar
          </button>
        </form>

        <Link href={`/fruto/${fruto.id}`} className="raiz-botao block text-center">
          Cancelar
        </Link>
      </div>
    </main>
  );
}
