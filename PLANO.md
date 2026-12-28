# PLANO.md — Project Wheat

## 1. Visão e objetivo

O Project Wheat é o portfólio pessoal de Bruno Trigo. A identidade usa o trigo como metáfora de crescimento por estudo, prática e projetos. O conteúdo do portfólio continua sendo HTML; CSS e JavaScript puro cuidam da apresentação e das interações.

O site atual está preparado para publicação como página estática. A publicação oficial ainda não foi realizada neste plano.

## 2. Estado atual do projeto

### 2.1. Arquitetura HTML

O HTML de manutenção está dividido entre `templates/index.html` e `sections/`. O comando `node scripts/gerar-html.js` combina o template e os fragmentos e grava o `index.html` completo na raiz. O navegador e o GitHub Pages usam esse HTML final; não há carregamento de seções com `fetch()` nem dependências npm necessárias para a geração.

Fragmentos existentes:

- `cabecalho.html`: marca, menu e navegação.
- `hero.html`: Hero, camadas SVG, Canvas e carrossel de tecnologias.
- `frase-origem.html`: frase de destaque e seção Origem.
- `sobre.html`: apresentação pessoal.
- `conhecimentos.html`: seletor e cartões de conhecimentos.
- `projetos.html`: cartões e carrosséis de projetos.
- `evolucao.html` e `laboratorio.html`: seções presentes no HTML, atualmente ocultas.
- `contato.html`: canais de contato.
- `rodape.html` e `lightbox.html`: rodapé e diálogo global de ampliação.

O `index.html` gerado deve ser atualizado executando o gerador depois de qualquer edição dos fragmentos ou do template. Não editar a saída manualmente.

### 2.2. Seções do portfólio

| Área | Identificador/classe | Estado atual |
|---|---|---|
| Início | `#inicio` | Visível; contém o Hero. |
| Frase de destaque | `.frase-destaque` | Visível, entre Hero e Origem. |
| Origem | `#origem` | Visível. |
| Sobre | `#sobre` | Visível. |
| Conhecimentos | `#aprendendo` | Visível. |
| Projetos | `#projetos` | Visível. |
| Evolução | `#evolucao` | No HTML com atributo `hidden`. |
| Laboratório | `#laboratorio` | No HTML com atributo `hidden`. |
| Contato | `#contato` | Visível; contém links de e-mail, GitHub e LinkedIn. |
| Rodapé | `.rodape` | Visível, fora de `<main>`. |

### 2.3. Funcionalidades implementadas

Os módulos de `js/` implementam:

- Menu responsivo e recolhimento ao ativar um link (`js/menu.js`).
- Estado de rolagem do cabeçalho (`js/cabecalho.js`).
- Entrada do Hero, pausa visual fora da área e carrossel de tecnologias com botões, teclado e gesto de toque (`js/hero.js`).
- Seletor de conhecimentos e renderização dos cartões (`js/conhecimentos.js`).
- Carrosséis de imagens dos projetos, paginação, autoplay condicionado à visibilidade e movimento reduzido, e lightbox (`js/projetos.js`).
- Animações de revelação e suporte a movimento reduzido (`js/revelacoes.js`).
- Partículas decorativas desenhadas em Canvas 2D (`js/particulas-canvas.js`).

O Canvas oficial fica no Hero (`#tela-particulas` em `sections/hero.html`). O módulo usa `Path2D` e o contexto 2D; não é uma cena 3D e não requer Three.js ou WebGL. Ele limita a resolução do canvas e trata redimensionamento, visibilidade da página/hero e `prefers-reduced-motion`. As camadas SVG do Hero e seus arquivos usados continuam em `assets/images/project-wheat/`.

### 2.4. Experimento de partículas

A cópia isolada `experimentos/canvas-particulas/` foi removida depois de uma comparação com o projeto principal. Todos os arquivos de fonte, ícones, imagens e camadas SVG do experimento tinham conteúdo idêntico a cópias em `assets/`. O conjunto de dados de partículas também correspondia exatamente ao módulo oficial: 561 círculos e 90 caminhos. Alguns módulos da cópia eram byte a byte iguais aos atuais; os demais arquivos HTML, CSS e JavaScript eram versões anteriores ou alternativas de funções que já existem no projeto principal. Não havia recurso ou dado exclusivo necessário à página oficial.

A implementação oficial permanece em `js/particulas-canvas.js`, e nenhum recurso exclusivo necessário ao site principal foi removido.

## 3. Organização e responsabilidades

```text
index.html                # saída completa publicada
templates/index.html      # documento global e marcadores
sections/                 # fragmentos HTML de manutenção
scripts/gerar-html.js     # montagem com módulos nativos do Node.js
js/                       # módulos da interface e do Canvas 2D
style.css                 # estilos gerais e responsivos
hero.css                  # estilos do Hero
assets/                   # imagens, fontes, ícones, SVGs e sprites
```

Responsabilidades:

- HTML: conteúdo e estrutura semântica.
- CSS: identidade visual, layout e responsividade.
- JavaScript: navegação e interações do portfólio.
- Node.js: montagem local do HTML final; não é runtime necessário no navegador.

Não reorganizar arquivos ou adicionar dependências sem uma necessidade técnica demonstrada.

## 4. Implementado, validado e ainda não validado

### Implementado

- Portfólio estático com fragmentos HTML e gerador Node.js.
- Canvas 2D oficial integrado ao Hero, além das camadas SVG existentes.
- Menu, conhecimentos, carrosséis, paginação, lightbox e animações nos módulos principais.
- Links de contato presentes na seção Contato.
- Recursos principais conservados fora da antiga cópia experimental.

### Validações registradas nesta atualização

- `node scripts/gerar-html.js`: executado com sucesso depois da remoção.
- `node --check` em todos os arquivos `js/*.js` da raiz: passou.
- `git diff --check`: passou.
- Busca por referências de caminho à cópia removida, fora deste registro histórico no próprio plano: não encontrou referências ativas.
- Comparação do conteúdo dos recursos do experimento com o projeto principal: todos os arquivos binários de recursos tinham cópia idêntica na pasta `assets/`.
- Comparação dos dados de partículas: os dados oficiais e experimentais são idênticos, com 561 círculos e 90 caminhos.

A validação visual e interativa em desktop e celular não foi concluída neste ambiente: as tentativas de inicialização do Edge headless falharam. Isso não demonstra uma falha do site; essa verificação permanece sem resultado. Não há medições quantitativas registradas para FPS, memória, CPU/GPU ou carregamento.

## 5. Pendências

Antes de tratar o site como inteiramente validado para a publicação, ainda é útil:

- Abrir o site em um navegador funcional e conferir os principais fluxos em desktop e celular: menu, navegação por âncoras, Hero/Canvas, seletor, carrosséis, paginação, lightbox e links.
- Conferir o resultado servido pelo caminho de publicação do GitHub Pages e os recursos locais.
- Registrar as verificações manuais de acessibilidade e responsividade que forem efetivamente realizadas.

A auditoria do ambiente não identificou um impedimento de arquitetura para servir o HTML estático no GitHub Pages. A publicação oficial permanece pendente e não é considerada concluída.

## 6. Melhorias opcionais futuras

Estas ideias não são funcionalidades atuais nem pré-requisitos conhecidos para publicar o portfólio:

- Avaliar uma experiência 3D ou transformação sincronizada com a rolagem, caso esse objetivo volte a ser aprovado. Isso exigiria decisão técnica e validação de desempenho antes de adicionar biblioteca ou renderizador.
- Medir desempenho do Canvas em dispositivos reais e considerar simplificações somente se as medições justificarem.
- Expandir as áreas ocultas de Evolução e Laboratório mediante decisão de conteúdo.
- Fazer uma revisão adicional de acessibilidade e metadados de publicação.

## 7. Princípios de manutenção

1. Preservar HTML, CSS e JavaScript puro como arquitetura principal.
2. Manter o conteúdo disponível no HTML final, sem depender de `fetch()` para montar a página.
3. Editar seções em `sections/` e regenerar `index.html`.
4. Preservar IDs, classes, atributos ARIA, links, conteúdo e ordem das seções, salvo mudança aprovada.
5. Não marcar testes, desempenho ou publicação como concluídos sem evidência.
6. Não tratar hipóteses de desempenho como defeitos confirmados.
7. Manter melhorias futuras separadas do estado implementado.

## 8. Situação para publicação

O projeto tem uma saída estática gerada e não há dependência de build no navegador. Não foi identificada uma barreira técnica conhecida para disponibilizá-lo no GitHub Pages. A publicação oficial ainda não ocorreu. A conferência visual e funcional em navegador segue sem confirmação neste ambiente; deve ser realizada quando houver um navegador de teste funcional.
