export function initAccordion() {
  const items = document.querySelectorAll(".accordion-item");

  items.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    const content = item.querySelector(".accordion-content");

    if (!trigger || !content) return;

    if (item.classList.contains("active")) {
      content.style.maxHeight = content.scrollHeight + "px";
    }

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      items.forEach((i) => {
        i.classList.remove("active");
        const t = i.querySelector(".accordion-trigger");
        const c = i.querySelector(".accordion-content");
        if (t) t.setAttribute("aria-expanded", "false");
        if (c) c.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}
