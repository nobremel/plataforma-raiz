import Link from "next/link";

export default function SementePage() {
  return (
    <main className="raiz-placa p-10 space-y-6">
      <h1 className="text-3xl font-bold text-raiz">🌱 Semente</h1>

      <p className="text-raiz leading-relaxed">
        A Semente representa as missões semanais, desafios, pequenas tarefas e o
        sistema RaizCoin. É o ponto de partida para novas aprendizagens e para o
        crescimento contínuo da árvore.
      </p>

      <Link href="/" className="raiz-link block">
        Voltar à árvore →
      </Link>
    </main>
  );
}
