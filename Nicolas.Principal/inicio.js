// Menú adaptable para celulares
const menuToggle = document.getElementById("menu_click");

// Cierra el menú después de seleccionar una sección
document.querySelectorAll(".header .nav a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menuToggle.checked = false;
  });
});

// Carrusel de imágenes del inicio
const carousel = document.getElementById("heroCarousel");

if (carousel) {
  const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
  const dots = Array.from(carousel.querySelectorAll(".carousel-dot"));
  const previousButton = carousel.querySelector(".carousel-prev");
  const nextButton = carousel.querySelector(".carousel-next");
  let currentSlide = 0;

  function showSlide(index) {
    if (slides.length === 0) return;

    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("active", slideIndex === currentSlide);
    });
    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === currentSlide;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }

  previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
  nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
  dots.forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));

  if (slides.length > 1) {
    window.setInterval(() => showSlide(currentSlide + 1), 5000);
  }
}
