interface SecaoRitualProps {
  id: string | number;
  titulo: React.ReactNode;        // aceita texto, JSX, ícones, componentes
  descricao?: string;
  children?: React.ReactNode;     // conteúdo interno da secção
}

export default function SecaoRitual({
  id,
  titulo,
  descricao,
  children
}: SecaoRitualProps) {
  return (
    <section id={`secao-${id}`} className="mb-6">
      <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
        {titulo}
      </h2>

      {descricao && (
        <p className="text-gray-600 mb-4">
          {descricao}
        </p>
      )}

      {children}
    </section>
  );
}
