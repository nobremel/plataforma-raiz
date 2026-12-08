import { prisma } from "@/lib/prisma";
import { editarFruto } from "../actions";
import Link from "next/link";

export default async function EditarFrutoPage({ params }: { params: { id: string } }) {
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

      <h1 className="text-3xl font-bold text-raiz">Editar Fruto</h1>

      <form action={editarFruto} className="raiz-placa p-6 space-y-4">
        <input type="hidden" name="id" value={fruto.id} />

        <label className="block">
          <span className="text-raiz">Título</span>
          <input
            type="text"
            name="titulo"
            defaultValue={fruto.titulo}
            className="raiz-input"
          />
        </label>

        <label className="block">
          <span className="text-raiz">Descrição</span>
          <textarea
            name="descricao"
            defaultValue={fruto.descricao || ""}
            className="raiz-input"
          />
        </label>

        <label className="block">
          <span className="text-raiz">Categoria</span>
          <input
            type="text"
            name="categoria"
            defaultValue={fruto.categoria}
            className="raiz-input"
          />
        </label>

        <label className="block">
          <span className="text-raiz">Origem</span>
          <input
            type="text"
            name="origem"
            defaultValue={fruto.origem}
            className="raiz-input"
          />
        </label>

        <label className="block">
          <span className="text-raiz">Ficheiro (URL)</span>
          <input
            type="text"
            name="ficheiro"
            defaultValue={fruto.ficheiro || ""}
            className="raiz-input"
          />
        </label>

        <label className="block">
          <span className="text-raiz">Thumbnail (URL)</span>
          <input
            type="text"
            name="thumbnail"
            defaultValue={fruto.thumbnail || ""}
            className="raiz-input"
          />
        </label>

        <button type="submit" className="raiz-botao block w-fit">
          ✔ Guardar alterações
        </button>
      </form>
    </main>
  );
}
