"use client";

import { useEffect } from "react";

export default function ScrollSpy() {
  useEffect(() => {
    const secoes = document.querySelectorAll("section[id]");
    const menuLinks = document.querySelectorAll(".menu-ritual a");

    function atualizarMenu() {
      let secaoAtiva = null;

      secoes.forEach(secao => {
        const rect = secao.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          secaoAtiva = secao.id;
        }
      });

      menuLinks.forEach(link => {
        link.classList.toggle("ativo", link.getAttribute("href") === `#${secaoAtiva}`);
      });
    }

    window.addEventListener("scroll", atualizarMenu);
    atualizarMenu();

    return () => window.removeEventListener("scroll", atualizarMenu);
  }, []);

  return null;
}
