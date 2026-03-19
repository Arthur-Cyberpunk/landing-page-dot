import { saveState, loadState } from "./storage.js";

const STORAGE_KEY = "atividade-objetiva";

export function initObjectiveActivity() {
  const optionsList = document.getElementById("objetiva-options");
  const btnResponder = document.getElementById("objetiva-responder");
  const btnAlterar = document.getElementById("objetiva-alterar");
  const feedback = document.getElementById("objetiva-feedback");

  if (!optionsList || !btnResponder || !btnAlterar || !feedback) return;

  const options = optionsList.querySelectorAll(".option");

  function getSelectedValue() {
    const radio = optionsList.querySelector('input[type="radio"]:checked');
    return radio ? radio.value : null;
  }

  function selectOption(value) {
    options.forEach((option) => {
      const radio = option.querySelector('input[type="radio"]');
      if (radio && radio.value === value) {
        radio.checked = true;
        option.classList.add("selected");
      } else {
        option.classList.remove("selected");
      }
    });
  }

  function restoreState() {
    const state = loadState(STORAGE_KEY);
    if (!state) return;

    if (state.selectedOption) {
      selectOption(state.selectedOption);
    }

    if (state.answered) {
      if (!state.feedbackClosed) {
        feedback.style.display = "block";
      }
      btnResponder.disabled = true;
      btnAlterar.disabled = false;

      options.forEach((opt) => {
        opt.style.pointerEvents = "none";
        opt.style.opacity = "0.7";
      });
    }
  }

  const closeBtn = feedback.querySelector(".feedback-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      feedback.style.display = "none";
      
      const state = loadState(STORAGE_KEY) || {};
      state.feedbackClosed = true;
      saveState(STORAGE_KEY, state);
    });
  }

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const radio = option.querySelector('input[type="radio"]');
      if (!radio) return;

      options.forEach((o) => o.classList.remove("selected"));
      option.classList.add("selected");
      radio.checked = true;

      const state = loadState(STORAGE_KEY) || {};
      state.selectedOption = radio.value;
      saveState(STORAGE_KEY, state);
    });
  });

  btnResponder.addEventListener("click", () => {
    const selectedValue = getSelectedValue();

    if (!selectedValue) {
      alert("Por favor, selecione uma opção antes de responder.");
      return;
    }

    feedback.style.display = "block";
    btnResponder.disabled = true;
    btnAlterar.disabled = false;

    options.forEach((opt) => {
      opt.style.pointerEvents = "none";
      opt.style.opacity = "0.7";
    });

    saveState(STORAGE_KEY, {
      selectedOption: selectedValue,
      answered: true,
      feedbackClosed: false,
    });
  });

  btnAlterar.addEventListener("click", () => {
    feedback.style.display = "none";
    btnAlterar.disabled = true;
    btnResponder.disabled = false;

    options.forEach((opt) => {
      opt.style.pointerEvents = "auto";
      opt.style.opacity = "1";
    });

    const state = loadState(STORAGE_KEY) || {};
    state.answered = false;
    saveState(STORAGE_KEY, state);
  });

  restoreState();
}
