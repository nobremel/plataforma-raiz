"use client";

import "@/globals.css";
import MenuSuperior from "@/components/MenuSuperior";

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body className="raiz-fundo min-h-screen">

        {/* MENU SUPERIOR GLOBAL */}
        <header>
          <MenuSuperior />
        </header>

        {/* CONTEÚDO SEMPRE ENVOLVIDO PELA PLACA */}
        <main className="p-4">
          <div className="raiz-placa">
            {children}
          </div>
        </main>

      </body>
    </html>
  );
}
