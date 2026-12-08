"use client";

import { useEffect, useState } from "react";

type PartePlanta = "raizes" | "caule" | "folhas" | "flores" | "frutos" | null;

/* 🔔 SOM RITUAL — carregado apenas no browser */
const somRitual =
  typeof window !== "undefined" ? new Audio("/som-raiz.mp3") : null;

export default function PlantaInterativa({ setTema }: { setTema: (t: string) => void }) {
  const [parteAtiva, setParteAtiva] = useState<PartePlanta>(null);

  /* 🔔 Função que toca o som ritual */
  const tocarSom = () => {
    if (somRitual) {
      somRitual.currentTime = 0;
      somRitual.volume = 0.35; // volume suave
      somRitual.play();
    }
  };

  /* 🌿 ANIMAÇÃO DE ENTRADA DOS ELEMENTOS */
  useEffect(() => {
    const elementos = document.querySelectorAll(".animar");

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) entrada.target.classList.add("visivel");
        });
      },
      { threshold: 0.6 }
    );

    elementos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);

  /* 🍃 FOLHAS A REAGIR AO SCROLL */
  useEffect(() => {
    const handleScroll = () => {
      const folhas = document.querySelector(".planta-folhas");
      if (folhas) {
        folhas.classList.add("folhas-scroll-ativa");
        setTimeout(() => folhas.classList.remove("folhas-scroll-ativa"), 800);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* 🌬️ VENTO RITUAL QUANDO O TEMA MUDA */
  useEffect(() => {
    if (!parteAtiva) return;

    const estrutura = document.querySelector(".planta-estrutura");
    if (estrutura) {
      estrutura.classList.add("vento-ativo");
      setTimeout(() => estrutura.classList.remove("vento-ativo"), 1600);
    }
  }, [parteAtiva]);

  return (
    <div className="planta-container">

      {/* 🔮 Aura ritual com pulso forte */}
      {parteAtiva && (
        <div className={`planta-aura aura-${parteAtiva} aura-forte`} />
      )}

      <h3 className="raiz-title">Planta Interativa Mundo Raiz</h3>

      <div className="planta-estrutura planta-respirar">


        {/* 🌱 RAÍZES */}
        <button
          className={`planta-no planta-raizes animar ${
            parteAtiva === "raizes" ? "raiz-vibracao" : ""
          }`}
          onClick={() => {
            tocarSom();
            setParteAtiva("raizes");
            setTema("tema-raizes");
          }}
        >
          🌱 Raízes
        </button>

        <div className="planta-tronco animar" />
        <div className="planta-ramo animar" />

        {/* 🌿 CAULE */}
        <button
          className="planta-no planta-caule animar"
          onClick={() => {
            tocarSom();
            setParteAtiva("caule");
            setTema("tema-caule");
          }}
        >
          🌿 Caule
        </button>

        {/* energia a subir pelo caule */}
        <div className={`planta-tronco animar ${parteAtiva === "caule" ? "caule-energia" : ""}`} />
        <div className="planta-ramo animar" />

        {/* 🍃 FOLHAS */}
        <button
          className="planta-no planta-folhas animar folhas-movimento"
          onClick={() => {
            tocarSom();
            setParteAtiva("folhas");
            setTema("tema-folhas");
          }}
        >
          🍃 Folhas
        </button>

        <div className="planta-tronco animar" />
        <div className="planta-ramo animar" />

        {/* 🌸 FLORES */}
        <button
          className={`planta-no planta-flores animar flores-abrir ${
            parteAtiva === "flores" ? "flor-ativa flor-brilho-ativo" : ""
          }`}
          onClick={() => {
            tocarSom();
            setParteAtiva("flores");
            setTema("tema-flores");
          }}
        >
          🌸 Flores
        </button>

        <div className="planta-tronco animar" />
        <div className="planta-ramo animar" />

        {/* 🍎 FRUTOS */}
        <button
          className={`planta-no planta-frutos animar frutos-vento ${
            parteAtiva === "frutos" ? "fruto-sombra-ativa" : ""
          }`}
          onClick={() => {
            tocarSom();
            setParteAtiva("frutos");
            setTema("tema-frutos");
          }}
        >
          🍎 Frutos
        </button>

      </div>

      {/* 📜 PAINEL COM NARRATIVA ANIMADA */}
      {parteAtiva && (
        <div className="planta-painel painel-animado">

          {parteAtiva === "raizes" && (
            <>
              <h4>Raízes — Fundamentos</h4>
              <p>Fundamentos, identidade, natureza, território, comunidade, ritual.</p>
              <a href="/curriculo/raizes">Ir para a página de Raízes →</a>
            </>
          )}

          {parteAtiva === "caule" && (
            <>
              <h4>Caule — Áreas de Conhecimento</h4>
              <p>Linguagem, matemática viva, ciências da vida, artes, movimento, mundo social.</p>
              <a href="/curriculo/caule">Ir para a página de Caule →</a>
            </>
          )}

          {parteAtiva === "folhas" && (
            <>
              <h4>Folhas — Competências</h4>
              <p>Autonomia, expressão, observação, criatividade, colaboração, pensamento crítico.</p>
              <a href="/curriculo/folhas">Ir para a página de Folhas →</a>
            </>
          )}

          {parteAtiva === "flores" && (
            <>
              <h4>Flores — Manifestações</h4>
              <p>Projetos, criações, rituais, exposições, práticas comunitárias.</p>
              <a href="/curriculo/flores">Ir para a página de Flores →</a>
            </>
          )}

          {parteAtiva === "frutos" && (
            <>
              <h4>Frutos — Resultados Vivos</h4>
              <p>Portfólios, registos, narrativas, objetos criados, contribuições comunitárias.</p>
              <a href="/curriculo/frutos">Ir para a página de Frutos →</a>
            </>
          )}

          <button
            className="planta-fechar"
            onClick={() => {
              tocarSom();
              setParteAtiva(null);
              setTema("");
            }}
          >
            Fechar
          </button>

        </div>
      )}
    </div>
  );
}


