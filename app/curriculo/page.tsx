import Link from "next/link";

export default function CurriculoPage() {
  return (
    <div className="curriculo-container">
      <h1 className="curriculo-titulo">🌳 Árvore do Conhecimento</h1>

      <p className="curriculo-intro">
        Uma árvore viva de aprendizagem onde cada parte representa um nível de profundidade,
        expressão e evolução do estudante.
      </p>

      <ul className="curriculo-lista">

        {/* CAULE — dentro de currículo */}
        <li>
          <Link href="/curriculo/caule" className="curriculo-link">
            🌿 Caule — Disciplinas nucleares
          </Link>
        </li>

        {/* FOLHA — dentro de currículo */}
        <li>
          <Link href="/curriculo/folha" className="curriculo-link">
            🍃 Folha — Competências transversais
          </Link>
        </li>

        {/* FLOR — dentro de currículo */}
        <li>
          <Link href="/curriculo/flor" className="curriculo-link">
            🌸 Flor — Projetos de estudo e investigação
          </Link>
        </li>

      </ul>

      <p className="curriculo-nota">
        Cada elemento da árvore representa um caminho de crescimento. Escolhe uma parte para explorar.
      </p>
    </div>
  );
}
