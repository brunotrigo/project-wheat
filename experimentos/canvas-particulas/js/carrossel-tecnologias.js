"use strict";

function iniciarCarrosselTecnologias() {
  const carrossel = document.querySelector("[data-carrossel-tecnologias]");
  if (!carrossel) return;

  const janela = carrossel.querySelector(".destaque__tecnologias-janela");
  const lista = carrossel.querySelector(".destaque__tecnologias-lista");
  const tecnologias = Array.from(lista.children);
  const botaoAnterior = carrossel.querySelector(
    "[data-tecnologias-anterior]",
  );
  const botaoProxima = carrossel.querySelector("[data-tecnologias-proxima]");
  let indice = 0;
  let inicioDeslize = null;

  const quantidadeVisivel = () =>
    Number.parseInt(
      getComputedStyle(janela).getPropertyValue("--tecnologias-visiveis"),
      10,
    ) || tecnologias.length;

  const atualizarCarrossel = () => {
    const indiceMaximo = Math.max(0, tecnologias.length - quantidadeVisivel());
    indice = Math.min(indice, indiceMaximo);
    const larguraItem = tecnologias[0]?.getBoundingClientRect().width || 0;
    const espaco = Number.parseFloat(getComputedStyle(lista).columnGap) || 0;

    lista.style.transform = `translateX(-${(larguraItem + espaco) * indice}px)`;
    botaoAnterior.disabled = indice === 0;
    botaoProxima.disabled = indice === indiceMaximo;
  };

  const moverCarrossel = (direcao) => {
    indice += direcao;
    atualizarCarrossel();
  };

  botaoAnterior.addEventListener("click", () => moverCarrossel(-1));
  botaoProxima.addEventListener("click", () => moverCarrossel(1));
  janela.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowLeft" || evento.key === "ArrowRight") {
      evento.preventDefault();
      moverCarrossel(evento.key === "ArrowRight" ? 1 : -1);
    }
  });
  janela.addEventListener("pointerdown", (evento) => {
    if (evento.pointerType === "touch") {
      inicioDeslize = { x: evento.clientX, y: evento.clientY };
    }
  });
  window.addEventListener("pointerup", (evento) => {
    if (!inicioDeslize) return;
    const diferencaX = evento.clientX - inicioDeslize.x;
    const diferencaY = evento.clientY - inicioDeslize.y;
    inicioDeslize = null;
    if (
      Math.abs(diferencaX) >= 36 &&
      Math.abs(diferencaX) > Math.abs(diferencaY)
    ) {
      moverCarrossel(diferencaX < 0 ? 1 : -1);
    }
  });
  window.addEventListener("pointercancel", () => {
    inicioDeslize = null;
  });
  window.addEventListener("resize", atualizarCarrossel);
  atualizarCarrossel();
}

function iniciarHeroLaboratorio() {
  iniciarCarrosselTecnologias();
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelector(".destaque")?.classList.add("entrada-pronta");
  }
}

iniciarHeroLaboratorio();
