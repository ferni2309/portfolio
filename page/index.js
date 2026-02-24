window.addEventListener("scroll", function () {
  const nav = document.querySelector(".nav");
  const header = document.querySelector(".header");

  // Detecta la posición del header
  const headerBottom = header.offsetTop + header.offsetHeight;

  if (window.scrollY > headerBottom) {
    nav.classList.add("nav--scrolled");
  } else {
    nav.classList.remove("nav--scrolled");
  }
});