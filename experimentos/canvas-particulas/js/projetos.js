export function iniciarProjetos() {
  const lightbox = document.querySelector("[data-lightbox-projeto]");
  const imagemLightbox = lightbox?.querySelector(".lightbox__imagem");
  const botaoFecharLightbox = lightbox?.querySelector("[data-lightbox-fechar]");
  let janelaCarrosselAnterior = null;
  const atualizarAutoplays = new Set();
  const atualizarTodosAutoplays = () =>
    atualizarAutoplays.forEach((atualizarAutoplay) => atualizarAutoplay());

  document.addEventListener("visibilitychange", atualizarTodosAutoplays);

  botaoFecharLightbox?.addEventListener("click", () => lightbox.close());
  lightbox?.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape") return;
    evento.preventDefault();
    lightbox.close();
  });
  lightbox?.addEventListener("click", (evento) => {
    if (evento.target === lightbox) lightbox.close();
  });
  lightbox?.addEventListener("close", () => {
    if (janelaCarrosselAnterior?.isConnected) {
      janelaCarrosselAnterior.focus({ preventScroll: true });
    }
    janelaCarrosselAnterior = null;
    imagemLightbox?.removeAttribute("src");
    atualizarTodosAutoplays();
  });

  document.querySelectorAll("[data-carrossel-projeto]").forEach((carrossel) => {
    const faixa = carrossel.querySelector(".carrossel-projeto__faixa");
    const imagens = faixa ? Array.from(faixa.querySelectorAll("img")) : [];
    const janela = carrossel.querySelector(".carrossel-projeto__janela");
    const paginacao = carrossel.querySelector(".carrossel-projeto__paginacao");
    if (!faixa || !paginacao || imagens.length < 2) {
      paginacao?.setAttribute("hidden", "");
      return;
    }

    let indiceImagem = 0;
    const definirImagem = (indice) => {
      indiceImagem = indice;
      faixa.style.transform = `translateX(-${indiceImagem * 100}%)`;
      pontos.forEach((ponto, indicePonto) =>
        ponto.setAttribute("aria-pressed", String(indicePonto === indiceImagem)),
      );
    };
    const pontos = imagens.map((_, indice) => {
      const ponto = document.createElement("button");
      ponto.type = "button";
      ponto.setAttribute("aria-label", `Mostrar imagem ${indice + 1}`);
      ponto.setAttribute("aria-pressed", String(indice === 0));
      ponto.addEventListener("click", () => definirImagem(indice));
      return ponto;
    });
    paginacao.replaceChildren(...pontos);

    faixa.addEventListener("click", (evento) => {
      const imagem = evento.target.closest?.("img");
      if (!imagem || !lightbox || !imagemLightbox || lightbox.open) return;
      imagemLightbox.src = imagem.currentSrc || imagem.src;
      imagemLightbox.alt = imagem.alt;
      janelaCarrosselAnterior = janela;
      janela?.focus({ preventScroll: true });
      lightbox.showModal();
      atualizarTodosAutoplays();
    });

    const moverImagem = (direcao) => {
      definirImagem((indiceImagem + direcao + imagens.length) % imagens.length);
    };

    carrossel.addEventListener("keydown", (evento) => {
      if (evento.key !== "ArrowLeft" && evento.key !== "ArrowRight") return;
      evento.preventDefault();
      moverImagem(evento.key === "ArrowRight" ? 1 : -1);
    });

    let temporizadorAutoplay = null;
    let estaVisivel = false;
    const pararAutoplay = () => {
      window.clearInterval(temporizadorAutoplay);
      temporizadorAutoplay = null;
    };
    const atualizarAutoplay = () => {
      const deveExecutar =
        estaVisivel &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        !document.hidden &&
        !lightbox?.open;

      if (!deveExecutar) {
        pararAutoplay();
      } else if (temporizadorAutoplay === null) {
        temporizadorAutoplay = window.setInterval(() => moverImagem(1), 6000);
      }
    };
    atualizarAutoplays.add(atualizarAutoplay);

    if ("IntersectionObserver" in window) {
      const observadorVisibilidade = new IntersectionObserver(([entrada]) => {
        estaVisivel = entrada.isIntersecting && entrada.intersectionRatio > 0;
        atualizarAutoplay();
      });
      observadorVisibilidade.observe(carrossel);
    } else {
      estaVisivel = true;
      atualizarAutoplay();
    }
  });
}
