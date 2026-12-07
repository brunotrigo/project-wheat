const projetosDeEstudo = {
  calculadora: {
    nome: "Calculadora",
    endereco: "https://github.com/brunotrigoa-agente01/calculadora-",
  },
  jogo: {
    nome: "Game",
    endereco: "https://github.com/brunogeass200-ux/aula_game_front",
  },
};

const niveisDeConhecimento = [
  "Iniciante",
  "Intermediário",
  "Avançado",
  "Especialista",
];

const areasDeConhecimento = [
  {
    titulo: "Frontend",
    icone: "▤",
    habilidades: [
      {
        nome: "HTML5 e CSS3",
        nivel: "Iniciante",
        progresso: 48,
        proximoNivel: "Intermediário",
        resumo:
          "Estruturo interfaces com HTML e ajusto apresentação e responsividade com CSS, aplicando esses fundamentos nas páginas dos dois projetos.",
        projetos: [projetosDeEstudo.calculadora, projetosDeEstudo.jogo],
      },
      {
        nome: "JavaScript e eventos",
        nivel: "Iniciante",
        progresso: 61,
        proximoNivel: "Intermediário",
        resumo:
          "Uso JavaScript para conectar controles e atualizações de interface: eventos de entrada na calculadora e comandos por teclado ou toque no game.",
        projetos: [projetosDeEstudo.calculadora, projetosDeEstudo.jogo],
      },
    ],
  },
  {
    titulo: "Backend",
    icone: "◫",
    habilidades: [
      {
        nome: "Node.js, CommonJS e módulos",
        nivel: "Iniciante",
        progresso: 53,
        proximoNivel: "Intermediário",
        resumo:
          "Monto o servidor da calculadora em Node.js e separo responsabilidades em módulos CommonJS para cálculo, histórico, banco e rotas.",
        projetos: [projetosDeEstudo.calculadora],
      },
      {
        nome: "Servidor HTTP e rotas",
        nivel: "Intermediário",
        progresso: 22,
        proximoNivel: "Avançado",
        resumo:
          "Crio rotas GET e POST, leio parâmetros e JSON, valido requisições e retorno respostas HTTP com status adequado.",
        projetos: [projetosDeEstudo.calculadora],
      },
    ],
  },
  {
    titulo: "Banco de dados",
    icone: "▦",
    habilidades: [
      {
        nome: "MySQL, SQL e modelagem",
        nivel: "Iniciante",
        progresso: 42,
        proximoNivel: "Intermediário",
        resumo:
          "Estruturo tabelas de usuários e cálculos, relaciono registros e pratico consultas parametrizadas para inserir e recuperar dados.",
        projetos: [projetosDeEstudo.calculadora],
      },
      {
        nome: "Integração Node.js com MySQL",
        nivel: "Iniciante",
        progresso: 37,
        proximoNivel: "Intermediário",
        resumo:
          "Conecto o servidor ao MySQL com mysql2/promise, usando pool e operações assíncronas para persistir e consultar cálculos.",
        projetos: [projetosDeEstudo.calculadora],
      },
    ],
  },
  {
    titulo: "Desenvolvimento de jogos",
    icone: "▣",
    habilidades: [
      {
        nome: "Canvas 2D e animação de sprites",
        nivel: "Iniciante",
        progresso: 52,
        proximoNivel: "Intermediário",
        resumo:
          "Desenho cenário e personagem no Canvas 2D e alterno quadros de sprites para representar corrida, salto, queda e aterrissagem.",
        projetos: [projetosDeEstudo.jogo],
      },
      {
        nome: "Gravidade e movimentação",
        nivel: "Iniciante",
        progresso: 46,
        proximoNivel: "Intermediário",
        resumo:
          "Aplico gravidade e velocidade para controlar saltos, queda e aterrissagem do personagem durante o loop do jogo.",
        projetos: [projetosDeEstudo.jogo],
      },
      {
        nome: "Colisões e hitboxes",
        nivel: "Iniciante",
        progresso: 58,
        proximoNivel: "Intermediário",
        resumo:
          "Ajusto áreas de colisão de obstáculos e itens para detectar contatos com o personagem, considerando a parte visível dos sprites.",
        projetos: [projetosDeEstudo.jogo],
      },
      {
        nome: "Lógica, estados e pontuação",
        nivel: "Iniciante",
        progresso: 64,
        proximoNivel: "Intermediário",
        resumo:
          "Organizo condições, repetições e funções no loop do jogo; controlo início, partida e fim, além da pontuação e do recorde local.",
        projetos: [projetosDeEstudo.jogo],
      },
    ],
  },
  {
    titulo: "Qualidade e organização",
    icone: "✓",
    habilidades: [
      {
        nome: "Testes automatizados",
        nivel: "Intermediário",
        progresso: 24,
        proximoNivel: "Avançado",
        resumo:
          "Pratico testes para a lógica, as rotas, a interface e o acesso ao banco, usando dependências simuladas quando necessário.",
        projetos: [projetosDeEstudo.calculadora],
      },
      {
        nome: "Validação e tratamento de erros",
        nivel: "Iniciante",
        progresso: 57,
        proximoNivel: "Intermediário",
        resumo:
          "Valido entradas, formatos e limites, e trato erros de cálculo e persistência com respostas e avisos adequados.",
        projetos: [projetosDeEstudo.calculadora],
      },
      {
        nome: "Variáveis de ambiente",
        nivel: "Iniciante",
        progresso: 41,
        proximoNivel: "Intermediário",
        resumo:
          "Pratico a configuração do servidor e do MySQL com variáveis de ambiente e dotenv, mantendo credenciais fora do código.",
        projetos: [projetosDeEstudo.calculadora],
      },
    ],
  },
];
const botaoMenu = document.querySelector(".botao-menu");
const menu = document.querySelector("#menu");

function definirMenu(aberto) {
  if (!menu || !botaoMenu) return;
  menu.classList.toggle("aberto", aberto);
  botaoMenu.setAttribute("aria-expanded", String(aberto));
  botaoMenu.textContent = aberto ? "Fechar" : "Menu";
}

botaoMenu?.addEventListener("click", () =>
  definirMenu(botaoMenu.getAttribute("aria-expanded") !== "true"),
);

menu?.querySelectorAll("a")
  .forEach((ancora) => ancora.addEventListener("click", () => definirMenu(false)));
const seletor = document.querySelector("#seletor-conhecimentos");
const resumo = document.querySelector(".conhecimentos__resumo");
const lista = document.querySelector(".conhecimentos__lista-cartoes");
function criarElemento(nomeTag, classe, texto) {
  const elemento = document.createElement(nomeTag);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

const lightbox = document.querySelector("[data-lightbox-projeto]");
const imagemLightbox = lightbox?.querySelector(".lightbox__imagem");
const botaoFecharLightbox = lightbox?.querySelector("[data-lightbox-fechar]");
let janelaCarrosselAnterior = null;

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
  const pararAutoplay = () => {
    window.clearInterval(temporizadorAutoplay);
    temporizadorAutoplay = null;
  };
  const iniciarAutoplay = () => {
    if (
      temporizadorAutoplay !== null ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.hidden ||
      lightbox?.open ||
      carrossel.matches(":hover") ||
      carrossel.contains(document.activeElement)
    ) {
      return;
    }
    temporizadorAutoplay = window.setInterval(() => moverImagem(1), 3000);
  };

  carrossel.addEventListener("mouseenter", pararAutoplay);
  carrossel.addEventListener("mouseleave", iniciarAutoplay);
  carrossel.addEventListener("focusin", pararAutoplay);
  carrossel.addEventListener("focusout", iniciarAutoplay);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pararAutoplay();
    } else {
      iniciarAutoplay();
    }
  });
  iniciarAutoplay();
});


function mostrarConhecimentos() {
  const area = areasDeConhecimento.find((item) => item.titulo === seletor?.value);
  if (!area || !resumo || !lista) return;
  const habilidades = criarElemento("ul", "conhecimentos__lista-habilidades");
  habilidades.setAttribute("aria-label", `Habilidades de ${area.titulo}`);
  area.habilidades.forEach((habilidade) =>
    habilidades.append(criarElemento("li", "", habilidade.nome)),
  );
  resumo.replaceChildren(criarElemento("h3", "", area.titulo), habilidades);
  lista.setAttribute("aria-label", `Detalhes de ${area.titulo}`);
  lista.replaceChildren(
    ...area.habilidades.map((habilidade) => {
      const cartao = criarElemento("article", "conhecimentos__cartao");
      cartao.setAttribute("aria-label", habilidade.nome);
      const cabecalho = criarElemento("div", "conhecimentos__cartao-cabecalho");
      const nome = criarElemento("div", "conhecimentos__cartao-nome");
      const icone = criarElemento("span", "conhecimentos__icone", area.icone);
      icone.setAttribute("aria-hidden", "true");
      nome.append(icone, criarElemento("h3", "conhecimentos__titulo", habilidade.nome));

      const status = criarElemento("div", "conhecimentos__grupo-status");
      const indiceNivel = niveisDeConhecimento.indexOf(habilidade.nivel);
      const proximoNivelEsperado = niveisDeConhecimento[indiceNivel + 1];
      const nivelValido =
        indiceNivel >= 0 &&
        typeof habilidade.proximoNivel === "string" &&
        habilidade.proximoNivel === proximoNivelEsperado;
      const progressoValido =
        typeof habilidade.progresso === "number" &&
        Number.isFinite(habilidade.progresso) &&
        habilidade.progresso >= 0 &&
        habilidade.progresso <= 100;

      if (nivelValido) {
        const niveis = criarElemento("div", "conhecimentos__niveis-status");
        niveis.append(
          criarElemento("span", "conhecimentos__nivel", habilidade.nivel),
          criarElemento("span", "conhecimentos__separador-nivel", "→"),
          criarElemento(
            "span",
            "conhecimentos__proximo-nivel",
            `Próximo: ${habilidade.proximoNivel}`,
          ),
        );
        status.append(niveis);
      }

      if (nivelValido && progressoValido) {
        const progresso = Math.min(100, Math.max(0, habilidade.progresso));
        const resumoProgresso = criarElemento(
          "div",
          "conhecimentos__resumo-progresso",
        );
        resumoProgresso.append(
          criarElemento("span", "conhecimentos__rotulo-progresso", "Progresso"),
          criarElemento(
            "span",
            "conhecimentos__percentual",
            `${progresso}%`,
          ),
        );
        status.append(resumoProgresso);

        const barra = criarElemento("span", "conhecimentos__barra-progresso");
        barra.setAttribute("role", "progressbar");
        barra.setAttribute("aria-label", `Progresso em ${habilidade.nome}`);
        barra.setAttribute("aria-valuemin", "0");
        barra.setAttribute("aria-valuemax", "100");
        barra.setAttribute("aria-valuenow", String(progresso));
        barra.setAttribute(
          "aria-valuetext",
          `${progresso}% entre ${habilidade.nivel} e ${habilidade.proximoNivel}`,
        );
        const preenchimento = criarElemento("span", "conhecimentos__preenchimento-progresso");
        preenchimento.style.width = `${progresso}%`;
        barra.append(preenchimento);
        status.append(barra);
      }
      cabecalho.append(nome, status);

      const detalhes = criarElemento("dl", "conhecimentos__detalhes");
      const pratica = criarElemento("div", "");
      const exemplos = criarElemento("dd", "");
      habilidade.projetos.forEach((projeto, indice) => {
        if (indice > 0) exemplos.append(document.createTextNode(" · "));
        const ancora = criarElemento(
          "a",
          "conhecimentos__projeto",
          projeto.nome + " ↗",
        );
        ancora.href = projeto.endereco;
        exemplos.append(ancora);
      });
      pratica.append(criarElemento("dt", "", "Na prática"), exemplos);
      detalhes.append(pratica);
      cartao.append(cabecalho, criarElemento("p", "cartao__texto", habilidade.resumo), detalhes);
      return cartao;
    }),
  );
}
seletor?.addEventListener("change", mostrarConhecimentos);
mostrarConhecimentos();

const carrosselTecnologias = document.querySelector(
  "[data-carrossel-tecnologias]",
);
if (carrosselTecnologias) {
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
    const indiceMaximo = Math.max(
      0,
      tecnologias.length - quantidadeVisivel(),
    );
    indiceTecnologia = Math.min(indiceTecnologia, indiceMaximo);
    const larguraItem = tecnologias[0]?.getBoundingClientRect().width || 0;
    const espaco = Number.parseFloat(
      getComputedStyle(listaTecnologias).columnGap,
    ) || 0;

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
    if (Math.abs(diferencaX) >= 36 && Math.abs(diferencaX) > Math.abs(diferencaY)) {
      moverCarrosselTecnologias(diferencaX < 0 ? 1 : -1);
    }
  });
  window.addEventListener("pointercancel", () => {
    inicioDeslize = null;
  });
  window.addEventListener("resize", atualizarCarrosselTecnologias);
  atualizarCarrosselTecnologias();
}

const hero = document.querySelector(".destaque");
if (
  hero &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  hero.classList.add("entrada-pronta");
}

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
  alvosRevelacao.length &&
  "IntersectionObserver" in window &&
  !prefereMovimentoReduzido.matches
) {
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

const cabecalho = document.querySelector(".cabecalho");
if (cabecalho) {
  const atualizarCabecalho = () => {
    cabecalho.classList.toggle("cabecalho--rolado", window.scrollY > 24);
  };

  atualizarCabecalho();
  window.addEventListener("scroll", atualizarCabecalho, { passive: true });
}
