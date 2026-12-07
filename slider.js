const slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(n) {
  slides[current].classList.remove("active");
  current = (n + slides.length) % slides.length;
  slides[current].classList.add("active");
}

document.getElementById("next").addEventListener("click", function () {
  showSlide(current + 1);
});

document.getElementById("prev").addEventListener("click", function () {
  showSlide(current - 1);
});