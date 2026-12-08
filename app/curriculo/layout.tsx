import MenuSuperior from "@/components/MenuSuperior";

import "../globals.css";

export const metadata = {
  title: "Currículo Mundo Raiz",
  description: "Estrutura ritualizada do currículo",
};

export default function CurriculoLayout({ children }) {
  return (
    <main className="raiz-main">
      <div className="curriculo-container raiz-placa">
        {children}
      </div>
    </main>
  );
}
