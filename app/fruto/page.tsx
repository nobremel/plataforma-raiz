import Link from "next/link";
import { adicionarFruto } from "./actions";
import { prisma } from "@/lib/prisma";

export default async function FrutoPage() {
  const frutos = await prisma.fruto.findMany({
    orderBy: { criadoEm: "desc" }
  });

  return (
    <main className="raiz-placa p-10 space-y-6">
      <h1 className="text-3xl font-bold text-raiz">🍎 Fruto</h1>

      <p className="text-raiz leading-relaxed">
        O Fruto reúne as produções das crianças: textos, vídeos, desenhos,
        apresentações, descobertas e criações.
      </p>

      <Link href="/" className="raiz-link block">
        Voltar à árvore →
      </Link>

      {/* FORMULÁRIO COMPLETO */}
      <form action={adicionarFruto} className="raiz-placa p-6 space-y-4">

        <label className="block">
          <span className="text-raiz">Título</span>
          <input
            type="text"
            name="titulo"
            required
            className="raiz-input"
          />
        </label>

        <label className="block">
          <span className="text-raiz">Descrição</span>
          <textarea
            name="descricao"
            className="raiz-input"
          />
        </label>

        <label className="block">
          <span className="text-raiz">Categoria</span>
          <select name="categoria" className="raiz-input">
            <option value="texto">Texto</option>
            <option value="video">Vídeo</option>
            <option value="imagem">Imagem</option>
            <option value="desenho">Desenho</option>
            <option value="descoberta">Descoberta</option>
            <option value="criacao">Criação</option>
            <option value="apresentacao">Apresentação</option>
            <option value="flor">Flor</option>
          </select>
        </label>

        <label className="block">
          <span className="text-raiz">Origem</span>
          <select name="origem" className="raiz-input">
            <option value="caule">Caule</option>
            <option value="folha">Folha</option>
            <option value="flor">Flor</option>
          </select>
        </label>

        <label className="block">
          <span className="text-raiz">Ficheiro (URL)</span>
          <input
            type="text"
            name="ficheiro"
            placeholder="https://..."
            className="raiz-input"
          />
        </label>

        <label className="block">
          <span className="text-raiz">Thumbnail (URL)</span>
          <input
            type="text"
            name="thumbnail"
            placeholder="https://..."
            className="raiz-input"
          />
        </label>

        <button type="submit" className="raiz-botao block w-fit">
          ✔ Criar Fruto
        </button>
      </form>

      {/* LISTA DE FRUTOS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
        {frutos.map((fruto) => (
          <div key={fruto.id} className="group relative raiz-placa overflow-hidden">
            
            {fruto.thumbnail ? (
              <img
                src={fruto.thumbnail}
                alt={fruto.titulo}
                className="w-full h-48 object-cover transition-all group-hover:brightness-75"
              />
            ) : (
              <div className="w-full h-48 raiz-placa flex items-center justify-center text-raiz">
                Sem imagem
              </div>
            )}

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
              <Link
                href={`/fruto/${fruto.id}`}
                className="raiz-botao pointer-events-auto"
              >
                Ver
              </Link>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-raiz">{fruto.titulo}</h3>
              <p className="text-sm text-raiz">
                {fruto.categoria} · {new Date(fruto.criadoEm).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
