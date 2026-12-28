const { readFileSync, writeFileSync } = require("node:fs");
const { resolve } = require("node:path");
const raizProjeto = resolve(__dirname, "..");
const caminhoTemplate = resolve(raizProjeto, "templates", "index.html");
const caminhoDestino = resolve(raizProjeto, "index.html");

const fragmentos = [
  "cabecalho",
  "hero",
  "frase-origem",
  "sobre",
  "conhecimentos",
  "projetos",
  "evolucao",
  "laboratorio",
  "contato",
  "rodape",
  "lightbox",
];

function contarOcorrencias(texto, trecho) {
  return texto.split(trecho).length - 1;
}

function gerarHtml() {
  let html = readFileSync(caminhoTemplate, "utf8");

  for (const nome of fragmentos) {
    const marcador = `<!-- @include:${nome} -->`;
    const caminhoFragmento = resolve(
      raizProjeto,
      "sections",
      `${nome}.html`,
    );

    if (contarOcorrencias(html, marcador) !== 1) {
      throw new Error(
        `O template deve conter exatamente um ponto de inserção para ${nome}.`,
      );
    }

    let conteudo;
    try {
      conteudo = readFileSync(caminhoFragmento, "utf8");
    } catch (erro) {
      if (erro.code === "ENOENT") {
        throw new Error(`Fragmento obrigatório não encontrado: sections/${nome}.html.`);
      }
      throw erro;
    }

    html = html.replace(marcador, conteudo);
  }

  if (html.includes("<!-- @include:")) {
    throw new Error("O HTML final ainda contém marcadores de montagem.");
  }

  writeFileSync(caminhoDestino, html, "utf8");
}

try {
  gerarHtml();
  console.log("HTML gerado com sucesso em index.html.");
} catch (erro) {
  console.error(`Falha ao gerar o HTML: ${erro.message}`);
  process.exitCode = 1;
}
