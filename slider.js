const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".slider__dot"));
const previousButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
let currentSlide = 0;

function showSlide(index) {
  if (slides.length === 0) {
    return;
  }

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach(function (slide, slideIndex) {
    const isActive = slideIndex === currentSlide;
    slide.hidden = !isActive;
    slide.classList.toggle("active", isActive);
    slide.setAttribute("aria-label", (slideIndex + 1) + " of " + slides.length);
  });

  dots.forEach(function (dot, dotIndex) {
    const isActive = dotIndex === currentSlide;
    dot.classList.toggle("active", isActive);

    if (isActive) {
      dot.setAttribute("aria-current", "true");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
}

if (previousButton) {
  previousButton.addEventListener("click", function () {
    showSlide(currentSlide - 1);
  });
}

if (nextButton) {
  nextButton.addEventListener("click", function () {
    showSlide(currentSlide + 1);
  });
}

dots.forEach(function (dot, index) {
  dot.addEventListener("click", function () {
    showSlide(index);
  });
});

showSlide(0);
