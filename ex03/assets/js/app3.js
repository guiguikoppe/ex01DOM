let contador = 0;

const botao = document.getElementById("botao-toggle");
const info = document.getElementById("info");
const contadorElemento = document.getElementById("contador");

botao.addEventListener("click", function () {

  if (info.classList.contains("oculto")) {
    info.classList.remove("oculto"); 
    botao.textContent = "Esconder informações ❌";

    contador++;
    contadorElemento.textContent = "Aberturas: " + contador;

  } else {
    info.classList.add("oculto");
    botao.textContent = "Mostrar informações 📂";
  }

});