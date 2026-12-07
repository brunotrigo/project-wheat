export function iniciarCabecalho() {
  const cabecalho = document.querySelector(".cabecalho");
  if (!cabecalho) return;

  const atualizarCabecalho = () => {
    cabecalho.classList.toggle("cabecalho--rolado", window.scrollY > 24);
  };

  atualizarCabecalho();
  window.addEventListener("scroll", atualizarCabecalho, { passive: true });
}
