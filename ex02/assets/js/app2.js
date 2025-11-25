const botao = document.querySelector("#botao-toggle");
const info = document.querySelector("#info");

botao.addEventListener("click", function () {
  info.classList.toggle("oculto");

  // Opcional: mudar o texto do botão conforme o estado
  if (info.classList.contains("oculto")) {
    botao.textContent = "Mostrar informações 📂 ";
  } else {
    botao.textContent = "Esconder informações 🚫 ";
  }
});