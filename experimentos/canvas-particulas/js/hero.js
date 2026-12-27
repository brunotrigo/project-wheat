function iniciarCarrosselTecnologias() {
  const carrosselTecnologias = document.querySelector(
    "[data-carrossel-tecnologias]",
  );
  if (!carrosselTecnologias) return;

  const janelaTecnologias = carrosselTecnologias.querySelector(
    ".destaque__tecnologias-janela",
  );
  const listaTecnologias = carrosselTecnologias.querySelector(
    ".destaque__tecnologias-lista",
  );
  const tecnologias = Array.from(listaTecnologias.children);
  const botaoAnterior = carrosselTecnologias.querySelector(
    "[data-tecnologias-anterior]",
  );
  const botaoProxima = carrosselTecnologias.querySelector(
    "[data-tecnologias-proxima]",
  );
  let indiceTecnologia = 0;
  let inicioDeslize = null;

  const quantidadeVisivel = () =>
    Number.parseInt(
      getComputedStyle(janelaTecnologias).getPropertyValue(
        "--tecnologias-visiveis",
      ),
      10,
    ) || tecnologias.length;

  const atualizarCarrosselTecnologias = () => {
    const indiceMaximo = Math.max(0, tecnologias.length - quantidadeVisivel());
    indiceTecnologia = Math.min(indiceTecnologia, indiceMaximo);
    const larguraItem = tecnologias[0]?.getBoundingClientRect().width || 0;
    const espaco =
      Number.parseFloat(getComputedStyle(listaTecnologias).columnGap) || 0;

    listaTecnologias.style.transform = `translateX(-${
      (larguraItem + espaco) * indiceTecnologia
    }px)`;
    botaoAnterior.disabled = indiceTecnologia === 0;
    botaoProxima.disabled = indiceTecnologia === indiceMaximo;
  };

  const moverCarrosselTecnologias = (direcao) => {
    indiceTecnologia += direcao;
    atualizarCarrosselTecnologias();
  };

  botaoAnterior.addEventListener("click", () =>
    moverCarrosselTecnologias(-1),
  );
  botaoProxima.addEventListener("click", () =>
    moverCarrosselTecnologias(1),
  );
  janelaTecnologias.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowLeft" || evento.key === "ArrowRight") {
      evento.preventDefault();
      moverCarrosselTecnologias(evento.key === "ArrowRight" ? 1 : -1);
    }
  });
  janelaTecnologias.addEventListener("pointerdown", (evento) => {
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
      moverCarrosselTecnologias(diferencaX < 0 ? 1 : -1);
    }
  });
  window.addEventListener("pointercancel", () => {
    inicioDeslize = null;
  });
  window.addEventListener("resize", atualizarCarrosselTecnologias);
  atualizarCarrosselTecnologias();
}

export function iniciarHero() {
  iniciarCarrosselTecnologias();
  pausarVisualForaDaHero();

  const hero = document.querySelector(".destaque");
  if (
    hero &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    hero.classList.add("entrada-pronta");
  }
}

function pausarVisualForaDaHero() {
  const hero = document.querySelector(".destaque");
  const visual = document.querySelector(".destaque__visual");
  if (!hero || !visual || !("IntersectionObserver" in window)) return;

  const observador = new IntersectionObserver(
    ([entrada]) => {
      visual.classList.toggle("is-paused", !entrada.isIntersecting);
    },
    { threshold: 0.05 },
  );
  observador.observe(hero);
}
