export default function DisciplinaPage({ params }) {
  return (
    <main className="raiz-placa p-10">
      <h1 className="text-3xl font-bold text-raiz">
        🌿 {params.id}
      </h1>

      <p className="text-raiz">
        Página da disciplina {params.id}.
      </p>
    </main>
  );
}
