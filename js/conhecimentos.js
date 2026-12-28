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

function criarElemento(nomeTag, classe, texto) {
  const elemento = document.createElement(nomeTag);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

function mostrarConhecimentos(seletor, resumo, lista) {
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
          criarElemento("span", "conhecimentos__percentual", `${progresso}%`),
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
        const preenchimento = criarElemento(
          "span",
          "conhecimentos__preenchimento-progresso",
        );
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
      cartao.append(
        cabecalho,
        criarElemento("p", "cartao__texto", habilidade.resumo),
        detalhes,
      );
      return cartao;
    }),
  );
}

export function iniciarConhecimentos() {
  const seletor = document.querySelector("#seletor-conhecimentos");
  const resumo = document.querySelector(".conhecimentos__resumo");
  const lista = document.querySelector(".conhecimentos__lista-cartoes");
  const atualizarConhecimentos = () =>
    mostrarConhecimentos(seletor, resumo, lista);

  seletor?.addEventListener("change", atualizarConhecimentos);
  atualizarConhecimentos();

  const painel = document.querySelector(".conhecimentos__seletor");
  const efeito = painel?.querySelector(".conhecimentos__cursor__efeito");
  if (!painel || !seletor || !efeito) return;

  // Mantém o efeito acima da camada nativa do campo select.
  document.body.append(efeito);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const iniciarAnimacao = () => {
      painel.classList.add("conhecimentos__animacao-iniciada");
      document.body.classList.add("conhecimentos__animacao-iniciada");
    };

    if ("IntersectionObserver" in window) {
      const observador = new IntersectionObserver((entradas, observer) => {
        if (!entradas.some((entrada) => entrada.isIntersecting)) return;

        iniciarAnimacao();
        observer.disconnect();
      });

      observador.observe(painel);
    } else {
      iniciarAnimacao();
    }
  }

  let quadroAgendado = 0;
  const posicionarCliqueIlustrativo = () => {
    cancelAnimationFrame(quadroAgendado);
    quadroAgendado = requestAnimationFrame(() => {
      const painelRect = painel.getBoundingClientRect();
      const seletorRect = seletor.getBoundingClientRect();
      const bordas = getComputedStyle(painel);
      const bordaEsquerda = parseFloat(bordas.borderLeftWidth) || 0;
      const bordaSuperior = parseFloat(bordas.borderTopWidth) || 0;
      const larguraConteudo =
        painel.clientWidth -
        (parseFloat(bordas.paddingLeft) || 0) -
        (parseFloat(bordas.paddingRight) || 0);
      const alturaConteudo =
        painel.clientHeight -
        (parseFloat(bordas.paddingTop) || 0) -
        (parseFloat(bordas.paddingBottom) || 0);

      // O ponto fica na faixa direita do campo e acompanha sua largura real.
      const alvoX = seletorRect.left + seletorRect.width * 0.89;
      const alvoY = seletorRect.top + seletorRect.height / 2;
      const pontoPainelX = alvoX - painelRect.left - bordaEsquerda;
      const pontoPainelY = alvoY - painelRect.top - bordaSuperior;

      painel.style.setProperty("--conhecimentos-clique-x", `${pontoPainelX}px`);
      painel.style.setProperty("--conhecimentos-clique-y", `${pontoPainelY}px`);
      painel.style.setProperty(
        "--conhecimentos-deslocamento-x",
        `${larguraConteudo * 0.05}px`,
      );
      painel.style.setProperty(
        "--conhecimentos-deslocamento-y",
        `${Math.min(72, Math.max(18, alturaConteudo * 0.15))}px`,
      );
      efeito.style.setProperty("--conhecimentos-clique-x", `${alvoX}px`);
      efeito.style.setProperty("--conhecimentos-clique-y", `${alvoY}px`);
    });
  };

  if ("ResizeObserver" in window) {
    const observador = new ResizeObserver(posicionarCliqueIlustrativo);
    observador.observe(painel);
    observador.observe(seletor);
  }

  window.addEventListener("resize", posicionarCliqueIlustrativo, { passive: true });
  window.addEventListener("scroll", posicionarCliqueIlustrativo, { passive: true });
  painel.addEventListener("transitionend", posicionarCliqueIlustrativo);
  window.visualViewport?.addEventListener("resize", posicionarCliqueIlustrativo, {
    passive: true,
  });
  window.visualViewport?.addEventListener("scroll", posicionarCliqueIlustrativo, {
    passive: true,
  });
  posicionarCliqueIlustrativo();
}
