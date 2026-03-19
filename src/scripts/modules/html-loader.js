const sections = [
  { id: "hero", path: "src/sections/hero.html" },
  { id: "content", path: "src/sections/content.html" },
  { id: "carousel", path: "src/sections/carousel.html" },
  { id: "quote-box", path: "src/sections/quote-box.html" },
  { id: "activities", path: "src/sections/activities.html" },
  { id: "faq", path: "src/sections/faq.html" },
  { id: "footer", path: "src/sections/footer.html" },
];

async function loadSection({ id, path }) {
  const container = document.getElementById(id);
  if (!container) return;

  const response = await fetch(path);
  const html = await response.text();
  container.innerHTML = html;
}

export async function loadAllSections() {
  await Promise.all(sections.map(loadSection));
}
