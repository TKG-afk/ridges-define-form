const slides = Array.from(document.querySelectorAll(".slide"));
const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");
const fullscreenButton = document.querySelector("#fullscreen");
const currentLabel = document.querySelector("#current");
const totalLabel = document.querySelector("#total");
const progressBar = document.querySelector("#bar");

let currentIndex = 0;

function showSlide(index) {
  currentIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === currentIndex);
  });
  currentLabel.textContent = String(currentIndex + 1);
  totalLabel.textContent = String(slides.length);
  progressBar.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

prevButton.addEventListener("click", prevSlide);
nextButton.addEventListener("click", nextSlide);

fullscreenButton.addEventListener("click", async () => {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
    return;
  }
  await document.documentElement.requestFullscreen();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
    event.preventDefault();
    nextSlide();
  }
  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    prevSlide();
  }
  if (event.key === "Home") {
    event.preventDefault();
    showSlide(0);
  }
  if (event.key === "End") {
    event.preventDefault();
    showSlide(slides.length - 1);
  }
});

let touchStartX = 0;

window.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
});

window.addEventListener("touchend", (event) => {
  const deltaX = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(deltaX) < 80) return;
  if (deltaX < 0) nextSlide();
  if (deltaX > 0) prevSlide();
});

showSlide(0);
