import Link from "next/link";

export default function CaulePage() {
  const disciplinas = [
    { id: "portugues", nome: "Português" },
    { id: "matematica", nome: "Matemática" },
    { id: "estudo-meio", nome: "Estudo do Meio" },
    { id: "expressoes", nome: "Expressões" },
    { id: "tic", nome: "TIC" }
  ];

  return (
    <main className="raiz-placa p-10 space-y-6">
      <h1 className="text-3xl font-bold text-raiz">🌿 Caule</h1>

      <p className="text-raiz leading-relaxed">
        O tronco do currículo — onde vivem as disciplinas nucleares.
      </p>

      <ul className="space-y-3">
        {disciplinas.map((d) => (
          <li key={d.id}>
            <Link href={`/curriculo/caule/${d.id}`} className="raiz-link">
              {d.nome} →
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
