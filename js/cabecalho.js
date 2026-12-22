export function iniciarCabecalho() {
  const cabecalho = document.querySelector(".cabecalho");
  const proximaSecao = document.querySelector(".frase-destaque");
  if (!cabecalho || !proximaSecao) return;

  const atualizarCabecalho = () => {
    const chegouAoCabecalho =
      proximaSecao.getBoundingClientRect().top <= cabecalho.offsetHeight;

    cabecalho.classList.toggle("cabecalho--rolado", chegouAoCabecalho);
  };

  atualizarCabecalho();
  window.addEventListener("scroll", atualizarCabecalho, { passive: true });
}
