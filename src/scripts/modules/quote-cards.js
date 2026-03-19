export function initQuoteCards() {
  const quoteSides = document.querySelectorAll(".quote-side");

  quoteSides.forEach((card) => {
    const btn = card.querySelector(".quote-side-btn");
    const content = card.querySelector(".quote-side-content");
    const questionMark = card.querySelector(".question-mark");

    if (!btn || !content || !questionMark) return;

    btn.addEventListener("click", () => {
      const isOpen = card.classList.contains("open");

      if (isOpen) {
        card.classList.remove("open");
        btn.textContent = "Fechar";
      } else {
        card.classList.add("open");
        btn.textContent = "Abrir";
      }
    });
  });

  const centerCard = document.querySelector(".quote-card-center");
  const centerBtn = document.querySelector(".btn-outline-dark");

  if (centerCard && centerBtn) {
    centerBtn.addEventListener("click", () => {
      const isOpen = centerCard.classList.contains("open");

      if (isOpen) {
        centerCard.classList.remove("open");
        centerBtn.textContent = "Fechar";
      } else {
        centerCard.classList.add("open");
        centerBtn.textContent = "Abrir";
      }
    });
  }
}
