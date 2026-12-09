import Link from "next/link";

export default function HomePage() {
  return (
    <main className="p-10 space-y-10">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold text-raiz">🏫 Escola Virtual </h1>
        <p className="text-lg text-raiz leading-relaxed">
          Uma árvore viva de aprendizagem para crianças do 1.º ciclo — onde cada
          ramo representa um caminho, cada folha uma descoberta, cada flor um
          projeto e cada fruto uma criação.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-raiz">
          🌳 Árvore da Escola Virtual
        </h2>

        <ul className="space-y-4 text-lg">
          <li>
            <Link href="/mundoraiz" className="raiz-link">
              🌱 Raiz — Fundamentação pedagógica
            </Link>
          </li>

          <li>
            <Link href="/curriculo/caule" className="raiz-link">
              🌿 Caule — Disciplinas nucleares
            </Link>
          </li>

          <li>
            <Link href="/curriculo/folha" className="raiz-link">
              🍃 Folha — Competências transversais
            </Link>
          </li>

          <li>
            <Link href="/curriculo/flor" className="raiz-link">
              🌸 Flor — Projetos de estudo e investigação
            </Link>
          </li>

          <li>
            <Link href="/fruto" className="raiz-link">
              🍎 Fruto — Produções e portefólio
            </Link>
          </li>

          <li>
            <Link href="/semente" className="raiz-link">
              🌱 Semente — Missões semanais e RaizCoin
            </Link>
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-raiz">
          Como funciona
        </h2>
        <p className="text-raiz leading-relaxed">
          A Escola Virtual combina momentos de estudo autónomo, encontros síncronos,
          projetos cooperativos e missões semanais. Cada criança avança ao seu
          ritmo, mas sempre ligada a uma comunidade de aprendizagem.
        </p>
      </section>
    </main>
  );
}
