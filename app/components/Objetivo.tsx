import { useState } from "react";

interface ObjetivoProps {
  id: string | number;
  texto: string;
  concluido: boolean;
  onToggle?: (id: string | number) => void;
}

export default function Objetivo({ id, texto, concluido, onToggle }: ObjetivoProps) {
  const [animar, setAnimar] = useState(false);

  function handleClick() {
    setAnimar(true);
    setTimeout(() => setAnimar(false), 300);

    if (onToggle) {
      onToggle(id);
    }
  }

  return (
    <div
      onClick={handleClick}
      className={`
        flex items-start gap-3 mb-3 p-3 rounded-lg border cursor-pointer transition-all duration-300
        ${concluido ? "bg-green-50 border-green-300" : "bg-white border-gray-300"}
        ${animar ? "scale-[1.02]" : ""}
      `}
    >
      <span
        className={`
          inline-block w-5 h-5 rounded-full border transition-all duration-300
          ${concluido ? "bg-green-400 border-green-500" : "bg-gray-200 border-gray-300"}
        `}
      />

      <p className="text-gray-800 leading-relaxed">
        {texto}
      </p>
    </div>
  );
}

