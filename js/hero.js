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
  if (
    hero &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    hero.classList.add("entrada-pronta");
  }

  iniciarSlideshowHero();
}

function iniciarSlideshowHero() {
  const hero = document.querySelector(".destaque");
  const camadas = Array.from(
    document.querySelectorAll(".destaque__imagem-camada"),
  );
  if (!hero || camadas.length === 0) return;

  const imagens = [
    "assets/imagens/hero/fundo diferente/image_502d6f16.jpg",
    "assets/imagens/hero/fundo diferente/image_5785b516.jpg",
    "assets/imagens/hero/fundo diferente/image_f3421cec.jpg",
    "assets/imagens/hero/mesmo fundos/Agricultura Digital em Ouro e Azul (1).png",
    "assets/imagens/hero/mesmo fundos/hero-wheat-03.png",
    "assets/imagens/hero/mesmo fundos/hero-wheat-04.png",
    "assets/imagens/hero/mesmo fundos/image_59e9b713.jpg",
    "assets/imagens/hero/mesmo fundos/image_6c2b83a9.jpg",
    "assets/imagens/hero/mesmo fundos/image_8bc64304.jpg",
    "assets/imagens/hero/mesmo fundos/image_d473ca74.jpg",
    "assets/imagens/hero/mesmo fundos/image_df521160.jpg",
    "assets/imagens/hero/Trigo — novos fundos e efeitos/trigo-azul-claro-orbitas.png",
    "assets/imagens/hero/Trigo — novos fundos e efeitos/trigo-champanhe-ondas-de-luz.png",
    "assets/imagens/hero/Trigo — novos fundos e efeitos/trigo-marfin-poeira-dourada.png",
    "assets/imagens/hero/Trigo — novos fundos e efeitos/trigo-verde-salvia-constelacao.png",
  ];

  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  let indice = -1;
  let trocando = false;
  let intervalo = null;

  const aplicarImagem = (origem) => {
    camadas.forEach((camada) => {
      const imagem = camada.querySelector(".destaque__imagem");
      if (imagem) imagem.src = origem;
    });
  };

  const carregarImagem = (origem) =>
    new Promise((resolve, reject) => {
      const imagem = new Image();
      imagem.onload = () => resolve(imagem);
      imagem.onerror = reject;
      imagem.src = origem;
    });

  const trocarImagem = async () => {
    if (trocando) return;
    trocando = true;

    const proximoIndice = (indice + 1) % imagens.length;
    const proximaImagem = imagens[proximoIndice];

    try {
      await carregarImagem(proximaImagem);
      camadas.forEach((camada) => camada.classList.add("is-fading"));
      window.setTimeout(() => {
        aplicarImagem(proximaImagem);
        indice = proximoIndice;
        camadas.forEach((camada) => camada.classList.remove("is-fading"));
        window.setTimeout(() => {
          trocando = false;
        }, 700);
      }, 700);
    } catch {
      trocando = false;
    }
  };

  const iniciarIntervalo = () => {
    if (intervalo) window.clearInterval(intervalo);
    intervalo = window.setInterval(trocarImagem, 5000);

    const proximaImagem = imagens[(indice + 1) % imagens.length];
    void carregarImagem(proximaImagem).catch(() => {});
  };

  if (!movimentoReduzido.matches) iniciarIntervalo();
  movimentoReduzido.addEventListener("change", (evento) => {
    if (evento.matches) {
      window.clearInterval(intervalo);
      intervalo = null;
      camadas.forEach((camada) => camada.classList.remove("is-fading"));
    } else {
      iniciarIntervalo();
    }
  });
}
