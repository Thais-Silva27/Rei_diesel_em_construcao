document.addEventListener("DOMContentLoaded", () => {
  const imagens = document.querySelectorAll("#carousel-imagens img");
  let indice = 0;

  // Deixa a primeira imagem visível
  imagens[indice].classList.add("active");

  setInterval(() => {
    // Remove a classe da imagem atual
    imagens[indice].classList.remove("active");

    // Avança o índice (e volta pro início se passar do último)
    indice = (indice + 1) % imagens.length;

    // Mostra a próxima imagem
    imagens[indice].classList.add("active");
  }, 5000); // troca a cada 5 segundos
});

document.addEventListener("DOMContentLoaded", () => {
  const imagensMarcas = document.querySelectorAll("#carousel-marcas img");
  let indexMarcas = 0;

  imagensMarcas[indexMarcas].classList.add("active");

  setInterval(() => {
    imagensMarcas[indexMarcas].classList.remove("active");
    indexMarcas = (indexMarcas + 1) % imagensMarcas.length;
    imagensMarcas[indexMarcas].classList.add("active");
  }, 3000); // troca a cada 3 segundos (diferente do outro carrossel)
});
