import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function FrutoIndividualPage({ params }: { params: { id: string } }) {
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

  const url = fruto.ficheiro || "";

  return (
    <main className="raiz-placa p-10 space-y-6">
      <Link href="/fruto" className="raiz-link block">
        ← Voltar ao portefólio
      </Link>

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-raiz">{fruto.titulo}</h1>

        <div className="flex gap-3">
          <Link href={`/fruto/${fruto.id}/editar`} className="raiz-botao block text-center">
            Editar
          </Link>

          <Link href={`/fruto/${fruto.id}/eliminar`} className="raiz-botao-danger block text-center">
            Eliminar
          </Link>
        </div>
      </div>

      <p className="text-raiz">
        {fruto.categoria} · {new Date(fruto.criadoEm).toLocaleDateString()}
      </p>

      {/* Renderização do ficheiro */}
      {url ? (
        <>
          {/* YouTube */}
          {(url.includes("youtube.com") || url.includes("youtu.be")) && (
            <div className="aspect-video w-full raiz-placa overflow-hidden">
              <iframe
                src={`https://www.youtube.com/embed/${url
                  .replace("https://youtu.be/", "")
                  .replace("https://www.youtube.com/watch?v=", "")}`}
                className="w-full h-full"
              />
            </div>
          )}

          {/* Vimeo */}
          {url.includes("vimeo.com") && (
            <div className="aspect-video w-full raiz-placa overflow-hidden">
              <iframe
                src={url.replace("vimeo.com", "player.vimeo.com/video")}
                className="w-full h-full"
              />
            </div>
          )}

          {/* Vídeo */}
          {(url.endsWith(".mp4") || url.endsWith(".webm")) && (
            <video src={url} controls className="w-full raiz-placa" />
          )}

          {/* Áudio */}
          {(url.endsWith(".mp3") || url.endsWith(".wav") || url.endsWith(".ogg")) && (
            <audio src={url} controls className="w-full mt-4 raiz-placa" />
          )}

          {/* PDF */}
          {url.endsWith(".pdf") && (
            <div className="w-full h-[600px] raiz-placa overflow-hidden">
              <iframe src={url} className="w-full h-full" />
            </div>
          )}

          {/* Office */}
          {(url.endsWith(".pptx") || url.endsWith(".docx") || url.endsWith(".xlsx")) && (
            <div className="w-full h-[600px] raiz-placa overflow-hidden">
              <iframe
                src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
                className="w-full h-full"
              />
            </div>
          )}

          {/* Google Docs */}
          {url.includes("docs.google.com/presentation") && (
            <div className="w-full h-[600px] raiz-placa overflow-hidden">
              <iframe src={url.replace("/edit", "/embed")} className="w-full h-full" />
            </div>
          )}

          {url.includes("docs.google.com/document") && (
            <div className="w-full h-[600px] raiz-placa overflow-hidden">
              <iframe src={url.replace("/edit", "/preview")} className="w-full h-full" />
            </div>
          )}

          {/* SVG */}
          {url.endsWith(".svg") && <img src={url} className="w-full raiz-placa" />}

          {/* ZIP */}
          {url.endsWith(".zip") && (
            <a href={url} download className="raiz-botao block w-fit">
              📦 Download ZIP
            </a>
          )}

          {/* Link externo */}
          {url.startsWith("http") &&
            !(
              url.includes("youtube.com") ||
              url.includes("youtu.be") ||
              url.includes("vimeo.com") ||
              url.endsWith(".mp4") ||
              url.endsWith(".webm") ||
              url.endsWith(".mp3") ||
              url.endsWith(".wav") ||
              url.endsWith(".ogg") ||
              url.endsWith(".pdf") ||
              url.endsWith(".zip") ||
              url.endsWith(".svg") ||
              url.endsWith(".pptx") ||
              url.endsWith(".docx") ||
              url.endsWith(".xlsx") ||
              url.includes("docs.google.com")
            ) && (
              <a href={url} target="_blank" className="raiz-link block raiz-placa p-4">
                🔗 Abrir link externo
              </a>
            )}

          {/* Fallback */}
          {!(
            url.includes("youtube.com") ||
            url.includes("youtu.be") ||
            url.includes("vimeo.com") ||
            url.endsWith(".mp4") ||
            url.endsWith(".webm") ||
            url.endsWith(".mp3") ||
            url.endsWith(".wav") ||
            url.endsWith(".ogg") ||
            url.endsWith(".pdf") ||
            url.endsWith(".zip") ||
            url.endsWith(".svg") ||
            url.endsWith(".pptx") ||
            url.endsWith(".docx") ||
            url.endsWith(".xlsx") ||
            url.includes("docs.google.com")
          ) && (
            <div className="raiz-placa p-6">
              <p className="text-raiz mb-3">Este ficheiro não tem visualização direta.</p>
              <a href={url} download className="raiz-botao block w-fit">
                📥 Download ficheiro
              </a>
            </div>
          )}
        </>
      ) : (
        <div className="raiz-placa w-full h-64 flex items-center justify-center text-raiz">
          Sem ficheiro
        </div>
      )}

      {fruto.descricao && (
        <p className="text-raiz leading-relaxed">{fruto.descricao}</p>
      )}

      <p className="text-sm text-raiz">
        Origem: <strong>{fruto.origem}</strong>
      </p>
    </main>
  );
}
