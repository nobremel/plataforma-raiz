export default async function Painel() {
  const res = await fetch("http://localhost:3000/api/objetivos", {
    cache: "no-store",
  });

  const objetivos = await res.json();

  if (!Array.isArray(objetivos)) {
    return (
      <main className="p-10 text-raiz">
        Erro: a API não devolveu uma lista de objetivos.
      </main>
    );
  }

  const concluidos = objetivos.filter((o) => o.concluido).length;
  const total = objetivos.length;

  return (
    <main className="p-10 space-y-6">
      <h1 className="text-3xl font-bold text-raiz">Painel</h1>

      <p className="text-raiz">
        {concluidos} de {total} objetivos concluídos
      </p>

      <div className="w-full h-4 raiz-placa overflow-hidden">
        <div
          className="h-full"
          style={{
            width: total === 0 ? "0%" : `${Math.round((concluidos / total) * 100)}%`,
            background: "rgba(120,180,120,0.9)",
          }}
        ></div>
      </div>
    </main>
  );
}
