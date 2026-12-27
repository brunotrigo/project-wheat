export function iniciarRevelacoes() {
  const alvosRevelacao = document.querySelectorAll("[data-revelar]");
  const alvosDigitacao = document.querySelectorAll("[data-digitacao]");
  const prefereMovimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  const finalizarDigitacao = (evento) => {
    if (evento.animationName !== "digitacao-trigo") return;
    const alvo = evento.currentTarget;
    alvo.classList.add("digitado");
    alvo.removeEventListener("animationend", finalizarDigitacao);
    alvo.removeEventListener("animationcancel", finalizarDigitacao);
  };

  alvosDigitacao.forEach((alvo) => {
    alvo.addEventListener("animationend", finalizarDigitacao);
    alvo.addEventListener("animationcancel", finalizarDigitacao);
  });

  if (
    !alvosRevelacao.length ||
    !("IntersectionObserver" in window) ||
    prefereMovimentoReduzido.matches
  ) {
    return;
  }

  document.querySelectorAll("[data-escalonar]").forEach((grupo) => {
    Array.from(grupo.children).forEach((item, indice) => {
      if (item.hasAttribute("data-revelar")) {
        item.style.setProperty(
          "--atraso-revelacao",
          `${Math.min(indice * 90, 270)}ms`,
        );
      }
    });
  });

  const temporizadoresRedefinicao = new WeakMap();
  const observadorRevelacao = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        const alvo = entrada.target;
        const redefinicaoPendente = temporizadoresRedefinicao.get(alvo);
        if (redefinicaoPendente !== undefined) {
          window.clearTimeout(redefinicaoPendente);
          temporizadoresRedefinicao.delete(alvo);
        }

        if (entrada.isIntersecting) {
          alvo.classList.add("visivel");
          return;
        }

        if (!alvo.classList.contains("visivel")) return;
        temporizadoresRedefinicao.set(
          alvo,
          window.setTimeout(() => {
            alvo.classList.remove("visivel");
            temporizadoresRedefinicao.delete(alvo);
          }, 120),
        );
      });
    },
    { threshold: 0 },
  );
  alvosRevelacao.forEach((alvo) => observadorRevelacao.observe(alvo));
  document.documentElement.classList.add("movimento-pronto");
}
