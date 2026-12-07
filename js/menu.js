export function iniciarMenu() {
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

  menu?.querySelectorAll("a").forEach((ancora) =>
    ancora.addEventListener("click", () => definirMenu(false)),
  );
}
