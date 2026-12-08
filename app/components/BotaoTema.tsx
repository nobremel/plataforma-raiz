"use client";

import { useEffect, useState } from "react";

export default function BotaoTema() {
  const [tema, setTema] = useState("claro");

  useEffect(() => {
    const guardado = localStorage.getItem("tema-ritual") || "claro";
    setTema(guardado);
    aplicarTema(guardado);
  }, []);

  function aplicarTema(valor) {
    document.body.classList.remove(
      "modo-noite",
      "modo-crepusculo",
      "modo-raiz",
      "modo-flor",
      "modo-fruto",
      "modo-aurora"
    );

    if (valor === "noite") document.body.classList.add("modo-noite");
    if (valor === "crepusculo") document.body.classList.add("modo-crepusculo");
    if (valor === "raiz") document.body.classList.add("modo-raiz");
    if (valor === "flor") document.body.classList.add("modo-flor");
    if (valor === "fruto") document.body.classList.add("modo-fruto");
    if (valor === "aurora") document.body.classList.add("modo-aurora");
  }

  function alternarTema() {
    const ordem = ["claro", "crepusculo", "noite", "raiz", "flor", "fruto", "aurora"];
    const proximo = ordem[(ordem.indexOf(tema) + 1) % ordem.length];

    setTema(proximo);
    aplicarTema(proximo);
    localStorage.setItem("tema-ritual", proximo);
  }

  const label =
    tema === "claro"
      ? "🌅 Modo Crepúsculo"
      : tema === "crepusculo"
      ? "🌙 Modo Noite"
      : tema === "noite"
      ? "🌳 Modo Raiz"
      : tema === "raiz"
      ? "🌸 Modo Flor"
      : tema === "flor"
      ? "🍎 Modo Fruto"
      : tema === "fruto"
      ? "🌌 Modo Aurora"
      : "☀️ Modo Claro";

  return (
    <button onClick={alternarTema} className="botao-tema-ritual">
      {label}
    </button>
  );
}
