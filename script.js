const projetosDeEstudo = {
  calculadora: {
    nome: "Calculadora",
    endereco: "https://github.com/brunotrigoa-agente01/calculadora-",
  },
  game: {
    nome: "Game",
    endereco: "https://github.com/brunogeass200-ux/aula_game_front",
  },
};

const areasDeAprendizagem = [
  {
    titulo: "Frontend",
    icone: "▤",
    habilidades: [
      {
        nome: "HTML5 e CSS3",
        nivel: "Em desenvolvimento",
        resumo:
          "Estruturo interfaces com HTML e ajusto apresentação e responsividade com CSS, aplicando esses fundamentos nas páginas dos dois projetos.",
        projetos: [projetosDeEstudo.calculadora, projetosDeEstudo.game],
      },
      {
        nome: "JavaScript e eventos",
        nivel: "Em desenvolvimento",
        resumo:
          "Uso JavaScript para conectar controles e atualizações de interface: eventos de entrada na calculadora e comandos por teclado ou toque no game.",
        projetos: [projetosDeEstudo.calculadora, projetosDeEstudo.game],
      },
    ],
  },
  {
    titulo: "Backend",
    icone: "◫",
    habilidades: [
      {
        nome: "Node.js, CommonJS e módulos",
        nivel: "Em desenvolvimento",
        resumo:
          "Monto o servidor da calculadora em Node.js e separo responsabilidades em módulos CommonJS para cálculo, histórico, banco e rotas.",
        projetos: [projetosDeEstudo.calculadora],
      },
      {
        nome: "Servidor HTTP e rotas",
        nivel: "Em desenvolvimento",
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
        nivel: "Em desenvolvimento",
        resumo:
          "Estruturo tabelas de usuários e cálculos, relaciono registros e pratico consultas parametrizadas para inserir e recuperar dados.",
        projetos: [projetosDeEstudo.calculadora],
      },
      {
        nome: "Integração Node.js com MySQL",
        nivel: "Em desenvolvimento",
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
        nivel: "Em desenvolvimento",
        resumo:
          "Desenho cenário e personagem no Canvas 2D e alterno quadros de sprites para representar corrida, salto, queda e aterrissagem.",
        projetos: [projetosDeEstudo.game],
      },
      {
        nome: "Gravidade e movimentação",
        nivel: "Em desenvolvimento",
        resumo:
          "Aplico gravidade e velocidade para controlar saltos, queda e aterrissagem do personagem durante o loop do jogo.",
        projetos: [projetosDeEstudo.game],
      },
      {
        nome: "Colisões e hitboxes",
        nivel: "Em desenvolvimento",
        resumo:
          "Ajusto áreas de colisão de obstáculos e itens para detectar contatos com o personagem, considerando a parte visível dos sprites.",
        projetos: [projetosDeEstudo.game],
      },
      {
        nome: "Lógica, estados e pontuação",
        nivel: "Em desenvolvimento",
        resumo:
          "Organizo condições, repetições e funções no loop do jogo; controlo início, partida e fim, além da pontuação e do recorde local.",
        projetos: [projetosDeEstudo.game],
      },
    ],
  },
  {
    titulo: "Qualidade e organização",
    icone: "✓",
    habilidades: [
      {
        nome: "Testes automatizados",
        nivel: "Em desenvolvimento",
        resumo:
          "Pratico testes para a lógica, as rotas, a interface e o acesso ao banco, usando dependências simuladas quando necessário.",
        projetos: [projetosDeEstudo.calculadora],
      },
      {
        nome: "Validação e tratamento de erros",
        nivel: "Em desenvolvimento",
        resumo:
          "Valido entradas, formatos e limites, e trato erros de cálculo e persistência com respostas e avisos adequados.",
        projetos: [projetosDeEstudo.calculadora],
      },
      {
        nome: "Variáveis de ambiente",
        nivel: "Praticando",
        resumo:
          "Pratico a configuração do servidor e do MySQL com variáveis de ambiente e dotenv, mantendo credenciais fora do código.",
        projetos: [projetosDeEstudo.calculadora],
      },
    ],
  },
];
const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

function definirMenu(aberto) {
  if (!menu || !botaoMenu) return;
  menu.classList.toggle("is-open", aberto);
  botaoMenu.setAttribute("aria-expanded", String(aberto));
  botaoMenu.textContent = aberto ? "Fechar" : "Menu";
}

botaoMenu?.addEventListener("click", () =>
  definirMenu(botaoMenu.getAttribute("aria-expanded") !== "true"),
);

menu?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => definirMenu(false)));
const seletor = document.querySelector("#learning-area");
const resumo = document.querySelector(".learn__summary");
const lista = document.querySelector(".learn__list");
function criarElemento(tipoTag, nomeClasse, texto) {
  const elemento = document.createElement(tipoTag);
  if (nomeClasse) elemento.className = nomeClasse;
  if (texto) elemento.textContent = texto;
  return elemento;
}


function mostrarAprendizagem() {
  const area = areasDeAprendizagem.find((item) => item.titulo === seletor?.value);
  if (!area || !resumo || !lista) return;
  const habilidades = criarElemento("ul", "learn__skills");
  habilidades.setAttribute("aria-label", `Habilidades de ${area.titulo}`);
  area.habilidades.forEach((habilidade) =>
    habilidades.append(criarElemento("li", "", habilidade.nome)),
  );
  resumo.replaceChildren(criarElemento("h3", "", area.titulo), habilidades);
  lista.setAttribute("aria-label", `Detalhes de ${area.titulo}`);
  lista.replaceChildren(
    ...area.habilidades.map((habilidade) => {
      const card = criarElemento("article", "learn__card");
      card.setAttribute("aria-label", habilidade.nome);
      const cabecalho = criarElemento("div", "learn__card-head");
      const nome = criarElemento("div", "learn__card-name");
      const icone = criarElemento("span", "learn__icon", area.icone);
      icone.setAttribute("aria-hidden", "true");
      nome.append(icone, criarElemento("h3", "learn__title", habilidade.nome));
      cabecalho.append(
        nome,
        criarElemento("span", "learn__status", habilidade.nivel),
      );
      const detalhes = criarElemento("dl", "learn__detail");
      const pratica = criarElemento("div", "");
      const exemplos = criarElemento("dd", "");
      habilidade.projetos.forEach((projeto, indice) => {
        if (indice > 0) exemplos.append(document.createTextNode(" · "));
        const link = criarElemento(
          "a",
          "learn__project",
          projeto.nome + " ↗",
        );
        link.href = projeto.endereco;
        exemplos.append(link);
      });
      pratica.append(criarElemento("dt", "", "Na prática"), exemplos);
      detalhes.append(pratica);
      card.append(cabecalho, criarElemento("p", "card__text", habilidade.resumo), detalhes);
      return card;
    }),
  );
}
seletor?.addEventListener("change", mostrarAprendizagem);
mostrarAprendizagem();

const revealTargets = document.querySelectorAll("[data-reveal]");
const typewriterTargets = document.querySelectorAll("[data-typewriter]");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);
const finishTypewriter = (event) => {
  if (event.animationName !== "wheat-typewriter") return;
  const target = event.currentTarget;
  target.classList.add("is-typed");
  target.removeEventListener("animationend", finishTypewriter);
  target.removeEventListener("animationcancel", finishTypewriter);
};
typewriterTargets.forEach((target) => {
  target.addEventListener("animationend", finishTypewriter);
  target.addEventListener("animationcancel", finishTypewriter);
});

if (
  revealTargets.length &&
  "IntersectionObserver" in window &&
  !prefersReducedMotion.matches
) {
  document.querySelectorAll("[data-stagger]").forEach((group) => {
    Array.from(group.children).forEach((item, index) => {
      if (item.hasAttribute("data-reveal")) {
        item.style.setProperty(
          "--reveal-delay",
          `${Math.min(index * 90, 270)}ms`,
        );
      }
    });
  });

  const resetTimers = new WeakMap();
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const target = entry.target;
        const pendingReset = resetTimers.get(target);
        if (pendingReset !== undefined) {
          window.clearTimeout(pendingReset);
          resetTimers.delete(target);
        }

        if (entry.isIntersecting) {
          target.classList.add("is-visible");
          return;
        }

        if (!target.classList.contains("is-visible")) return;
        resetTimers.set(
          target,
          window.setTimeout(() => {
            target.classList.remove("is-visible");
            resetTimers.delete(target);
          }, 120),
        );
      });
    },
    { threshold: 0 },
  );
  revealTargets.forEach((target) => revealObserver.observe(target));
  document.documentElement.classList.add("motion-ready");
}
