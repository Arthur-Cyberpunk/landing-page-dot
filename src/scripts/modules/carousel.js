export function initCarousel() {
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".carousel-dot");
  const prevBtn = document.querySelector(".carousel-arrow.prev");
  const nextBtn = document.querySelector(".carousel-arrow.next");

  if (!slides.length) return;

  let current = 0;
  let autoPlayInterval;

  function updateControls() {
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === slides.length - 1;
  }

  function goTo(index) {
    if (index < 0 || index >= slides.length) return;

    slides[current].classList.remove("active");
    dots[current].classList.remove("active");

    current = index;

    slides[current].classList.add("active");
    dots[current].classList.add("active");

    updateControls();
    resetAutoPlay();
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    autoPlayInterval = setInterval(() => {
      const nextIndex = current + 1;
      if (nextIndex < slides.length) {
        goTo(nextIndex);
      } else {
        goTo(0);
      }
    }, 5000);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (current > 0) goTo(current - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (current < slides.length - 1) goTo(current + 1);
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goTo(Number(dot.dataset.index));
    });
  });

  updateControls();
  resetAutoPlay();
}
