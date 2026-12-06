const atualizarPosicaoMolduraDestaque = (secaoDestaque, envoltorioVideoDestaque) => {
  const retanguloDestaque = secaoDestaque.getBoundingClientRect();
  const retanguloVideo = envoltorioVideoDestaque.getBoundingClientRect();
  const topo = retanguloVideo.top - retanguloDestaque.top;
  const esquerda = retanguloVideo.left - retanguloDestaque.left;
  const alturaRestante = Math.max(0, secaoDestaque.clientHeight - topo);
  secaoDestaque.style.setProperty("--destaque-moldura-topo", `${topo}px`);
  secaoDestaque.style.setProperty("--destaque-moldura-esquerda", `${esquerda}px`);
  secaoDestaque.style.setProperty(
    "--destaque-moldura-altura",
    `${alturaRestante * 0.9}px`,
  );
};

const videoDestaque = document.querySelector(".destaque__video");
if (videoDestaque) {
  videoDestaque.playbackRate = 0.65;
  const envoltorioVideoDestaque = videoDestaque.closest(".destaque__envoltorio-video");
  const secaoDestaque = videoDestaque.closest(".destaque");
  const usaControleAoSobreporPonteiro = window.matchMedia("(hover: hover)").matches;
  let ponteiroSobreVideo = !usaControleAoSobreporPonteiro;
  let videoDestaqueVisivel = false;
  let idQuadroLinhaTempo = 0;
  let marcaTemporalAnteriorLinhaTempo = 0;
  let direcaoLinhaTempo = 0;
  let tempoDesejadoLinhaTempo = 0;
  let buscaPendente = false;
  let marcaTemporalUltimaBusca = 0;
  let estaReproduzindoEmTelaPequena = false;

  videoDestaque.addEventListener("seeking", () => {
    buscaPendente = true;
  });
  videoDestaque.addEventListener("seeked", () => {
    buscaPendente = false;
  });

  if (envoltorioVideoDestaque && secaoDestaque) {
    atualizarPosicaoMolduraDestaque(secaoDestaque, envoltorioVideoDestaque);
    window.addEventListener("resize", () =>
      atualizarPosicaoMolduraDestaque(secaoDestaque, envoltorioVideoDestaque),
    );
    if ("ResizeObserver" in window) {
      const observadorPosicaoMolduraDestaque = new ResizeObserver(
        () => atualizarPosicaoMolduraDestaque(secaoDestaque, envoltorioVideoDestaque),
      );
      observadorPosicaoMolduraDestaque.observe(envoltorioVideoDestaque);
      const conteudoDestaque = secaoDestaque.querySelector(".limite-conteudo");
      if (conteudoDestaque) observadorPosicaoMolduraDestaque.observe(conteudoDestaque);
    }
  }

  const pararLinhaTempo = () => {
    if (idQuadroLinhaTempo) cancelAnimationFrame(idQuadroLinhaTempo);
    idQuadroLinhaTempo = 0;
    direcaoLinhaTempo = 0;
  };

  const obterDirecaoLinhaTempo = () => {
    if (
      !videoDestaqueVisivel ||
      document.visibilityState !== "visible" ||
      !Number.isFinite(videoDestaque.duration)
    ) {
      return 0;
    }
    return ponteiroSobreVideo ? 1 : -1;
  };

  const atualizarLinhaTempo = () => {
    if (usaControleAoSobreporPonteiro) {
      videoDestaque.pause();
      const direcao = obterDirecaoLinhaTempo();
      if (!direcao) {
        pararLinhaTempo();
        return;
      }

      if (!idQuadroLinhaTempo) {
        tempoDesejadoLinhaTempo = videoDestaque.currentTime;
      }
      const noInicio = videoDestaque.currentTime <= 0;
      const noFim = videoDestaque.currentTime >= videoDestaque.duration;
      if ((direcao > 0 && noFim) || (direcao < 0 && noInicio)) {
        pararLinhaTempo();
        videoDestaque.currentTime = direcao > 0 ? videoDestaque.duration : 0;
        return;
      }

      direcaoLinhaTempo = direcao;
      if (idQuadroLinhaTempo) return;
      marcaTemporalAnteriorLinhaTempo = performance.now();
      const animarQuadro = (marcaTemporal) => {
        const direcaoDesejada = obterDirecaoLinhaTempo();
        if (!direcaoDesejada) {
          pararLinhaTempo();
          return;
        }

        if (direcaoDesejada !== direcaoLinhaTempo) {
          direcaoLinhaTempo = direcaoDesejada;
          marcaTemporalAnteriorLinhaTempo = marcaTemporal;
        }

        const segundosDecorridos = Math.min(
          (marcaTemporal - marcaTemporalAnteriorLinhaTempo) / 1000,
          0.1,
        );
        marcaTemporalAnteriorLinhaTempo = marcaTemporal;
        const duracao = videoDestaque.duration;
        tempoDesejadoLinhaTempo = Math.max(
          0,
          Math.min(
            duracao,
            tempoDesejadoLinhaTempo +
              segundosDecorridos * videoDestaque.playbackRate * direcaoLinhaTempo,
          ),
        );

        const passoBusca = videoDestaque.playbackRate / 15;
        const diferencaBusca = Math.abs(tempoDesejadoLinhaTempo - videoDestaque.currentTime);
        const tempoDesdeBusca =
          marcaTemporal - marcaTemporalUltimaBusca >= 1000 / 15;
        if (
          !videoDestaque.seeking &&
          !buscaPendente &&
          diferencaBusca >= passoBusca &&
          tempoDesdeBusca
        ) {
          marcaTemporalUltimaBusca = marcaTemporal;
          buscaPendente = true;
          videoDestaque.currentTime = tempoDesejadoLinhaTempo;
        }

        if (
          (direcaoLinhaTempo > 0 && tempoDesejadoLinhaTempo >= duracao) ||
          (direcaoLinhaTempo < 0 && tempoDesejadoLinhaTempo <= 0)
        ) {
          videoDestaque.currentTime =
            direcaoLinhaTempo > 0 ? duracao : 0;
          pararLinhaTempo();
          return;
        }

        idQuadroLinhaTempo = requestAnimationFrame(animarQuadro);
      };
      idQuadroLinhaTempo = requestAnimationFrame(animarQuadro);
      return;
    }

    pararLinhaTempo();
    const podeReproduzirAutomaticamente =
      videoDestaqueVisivel && document.visibilityState === "visible";
    if (!podeReproduzirAutomaticamente) {
      estaReproduzindoEmTelaPequena = false;
      videoDestaque.pause();
      return;
    }
    if (estaReproduzindoEmTelaPequena && !videoDestaque.paused) return;
    estaReproduzindoEmTelaPequena = true;
    videoDestaque.play().catch((erro) => {
      estaReproduzindoEmTelaPequena = false;
      if (erro?.name !== "AbortError") {
        console.warn("Could not start Hero video playback.", erro);
      }
    });
  };

  if (usaControleAoSobreporPonteiro && envoltorioVideoDestaque) {
    secaoDestaque.addEventListener("pointermove", (evento) => {
      if (evento.pointerType !== "mouse") return;
      const limites = envoltorioVideoDestaque.getBoundingClientRect();
      ponteiroSobreVideo =
        evento.clientX >= limites.left &&
        evento.clientX <= limites.right &&
        evento.clientY >= limites.top &&
        evento.clientY <= limites.bottom;
      envoltorioVideoDestaque.classList.toggle("sob-ponteiro", ponteiroSobreVideo);
      atualizarLinhaTempo();
    });
    secaoDestaque.addEventListener("pointerleave", () => {
      ponteiroSobreVideo = false;
      envoltorioVideoDestaque.classList.remove("sob-ponteiro");
      atualizarLinhaTempo();
    });
  }

  videoDestaque.addEventListener("loadedmetadata", () => {
    if (usaControleAoSobreporPonteiro) {
      videoDestaque.pause();
      if (videoDestaque.currentTime !== 0) videoDestaque.currentTime = 0;
      atualizarLinhaTempo();
    }
  });

  if ("IntersectionObserver" in window) {
    envoltorioVideoDestaque?.classList.add("animacao-pronta");
    const proporcaoEntrada = 0.3;
    const proporcaoSaida = 0.1;

    videoDestaque.pause();
    videoDestaque.currentTime = 0;
    const observadorVideoDestaque = new IntersectionObserver(
      ([entrada]) => {
        const estaVisivel = videoDestaqueVisivel
          ? entrada.isIntersecting && entrada.intersectionRatio > proporcaoSaida
          : entrada.isIntersecting && entrada.intersectionRatio >= proporcaoEntrada;
        if (estaVisivel === videoDestaqueVisivel) return;

        videoDestaqueVisivel = estaVisivel;
        if (estaVisivel) envoltorioVideoDestaque?.classList.add("entrou");
        atualizarLinhaTempo();
      },
      { threshold: [0, proporcaoSaida, proporcaoEntrada] },
    );
    observadorVideoDestaque.observe(videoDestaque);
    document.addEventListener("visibilitychange", () => {
      if (usaControleAoSobreporPonteiro) pararLinhaTempo();
      else if (document.visibilityState !== "visible") {
        estaReproduzindoEmTelaPequena = false;
        videoDestaque.pause();
      }
      atualizarLinhaTempo();
    });
  }
}
