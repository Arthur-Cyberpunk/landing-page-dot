import { saveState, loadState } from "./storage.js";

const STORAGE_KEY = "atividade-discursiva";

export function initDiscursiveActivity() {
  const textarea = document.getElementById("discursiva-textarea");
  const btnResponder = document.getElementById("discursiva-responder");
  const btnAlterar = document.getElementById("discursiva-alterar");
  const feedback = document.getElementById("discursiva-feedback");

  if (!textarea || !btnResponder || !btnAlterar || !feedback) return;

  function restoreState() {
    const state = loadState(STORAGE_KEY);
    if (!state) return;

    if (state.content) {
      textarea.value = state.content;
    }

    if (state.answered) {
      if (!state.feedbackClosed) {
        feedback.style.display = "block";
      }
      btnResponder.disabled = true;
      btnAlterar.disabled = false;
      textarea.disabled = true;
    }
  }

  textarea.addEventListener("input", () => {
    const state = loadState(STORAGE_KEY) || {};
    state.content = textarea.value;
    saveState(STORAGE_KEY, state);
  });

  const closeBtn = feedback.querySelector(".feedback-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      feedback.style.display = "none";
      
      const state = loadState(STORAGE_KEY) || {};
      state.feedbackClosed = true;
      saveState(STORAGE_KEY, state);
    });
  }

  btnResponder.addEventListener("click", () => {
    const resposta = textarea.value.trim();

    if (!resposta) {
      alert("Por favor, digite sua resposta antes de enviar.");
      return;
    }

    feedback.style.display = "block";
    btnResponder.disabled = true;
    btnAlterar.disabled = false;
    textarea.disabled = true;

    saveState(STORAGE_KEY, {
      content: textarea.value,
      answered: true,
      feedbackClosed: false,
    });
  });

  btnAlterar.addEventListener("click", () => {
    feedback.style.display = "none";
    btnAlterar.disabled = true;
    btnResponder.disabled = false;
    textarea.disabled = false;
    textarea.focus();

    saveState(STORAGE_KEY, {
      content: textarea.value,
      answered: false,
    });
  });

  restoreState();
}
