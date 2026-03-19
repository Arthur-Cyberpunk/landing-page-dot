import { loadAllSections } from "./modules/html-loader.js";
import { initAccordion } from "./modules/accordion.js";
import { initCarousel } from "./modules/carousel.js";
import { initQuoteCards } from "./modules/quote-cards.js";
import { initAudioPlayer } from "./modules/audio-player.js";
import { initDiscursiveActivity } from "./modules/discursive-activity.js";
import { initObjectiveActivity } from "./modules/objective-activity.js";
import { setFooterYear } from "./modules/footer.js";

document.addEventListener("DOMContentLoaded", async () => {
  await loadAllSections();
  initAccordion();
  initCarousel();
  initQuoteCards();
  initAudioPlayer();
  initDiscursiveActivity();
  initObjectiveActivity();
  setFooterYear();
});
