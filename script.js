document.getElementById("btnLeerMas").addEventListener("click", function() {
  const texto = document.getElementById("textoOculto");
  if (texto.classList.contains("oculto")) {
    texto.classList.remove("oculto");
    this.textContent = "Leer menos";
  } else {
    texto.classList.add("oculto");
    this.textContent = "Leer más...";
  }
});

window.addEventListener("scroll", () => {
  const titulo = document.getElementById("titulo");
  titulo.style.transform = `translateY(${window.scrollY * 0.2}px)`;
});