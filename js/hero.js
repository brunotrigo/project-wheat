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

  const hero = document.querySelector(".destaque");
  const imagensHero = hero
    ? Array.from(hero.querySelectorAll(".destaque__imagem"))
    : [];

  if (!hero) return;

  const prefereMovimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  let pedidoAnimacao = null;

  const atualizarParallaxHero = () => {
    pedidoAnimacao = null;

    const limite = hero.offsetHeight;
    if (!limite) return;

    const progresso = Math.min(
      1,
      Math.max(0, -hero.getBoundingClientRect().top / limite),
    );
    const deslocamentoMaximo = window.innerWidth < 961 ? 18 : 32;
    const deslocamento = progresso * deslocamentoMaximo;

    imagensHero.forEach((imagem) => {
      imagem.style.setProperty(
        "--hero-parallax-y",
        `${deslocamento.toFixed(2)}px`,
      );
    });
  };

  const agendarParallaxHero = () => {
    if (pedidoAnimacao !== null) return;
    pedidoAnimacao = window.requestAnimationFrame(atualizarParallaxHero);
  };

  const ativarParallax = () => {
    hero.classList.add("entrada-pronta");
    window.addEventListener("scroll", agendarParallaxHero, { passive: true });
    window.addEventListener("resize", agendarParallaxHero);
    atualizarParallaxHero();
  };

  const desativarParallax = () => {
    window.removeEventListener("scroll", agendarParallaxHero);
    window.removeEventListener("resize", agendarParallaxHero);
    imagensHero.forEach((imagem) => {
      imagem.style.removeProperty("--hero-parallax-y");
    });
  };

  if (!prefereMovimentoReduzido.matches) {
    ativarParallax();
  } else {
    desativarParallax();
  }

  prefereMovimentoReduzido.addEventListener("change", (evento) => {
    if (evento.matches) {
      desativarParallax();
    } else {
      ativarParallax();
    }
  });
}
