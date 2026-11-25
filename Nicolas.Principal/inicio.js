// Menú adaptable para celulares
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("show");

  const menuAbierto = mainNav.classList.contains("show");
  menuToggle.setAttribute("aria-expanded", menuAbierto);
});

// Cierra el menú después de seleccionar una sección
document.querySelectorAll(".nav-link").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    mainNav.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
