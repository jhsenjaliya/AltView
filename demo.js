const preview = document.querySelector(".preview");
const layoutButtons = [...document.querySelectorAll("button[data-layout]")];
const sideButtons = [...document.querySelectorAll("button[data-side]")];
const questions = document.querySelector("#demo-questions");
const questionsToggle = document.querySelector(".questions-toggle");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let questionsOpen = false;

function updateQuestions() {
  questions.hidden = preview.dataset.layout !== "standard" && !questionsOpen;
  questionsToggle.setAttribute("aria-expanded", String(questionsOpen));
}

function updateView(control, value, buttons) {
  const apply = () => {
    preview.dataset[control] = value;
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset[control] === value));
    });
    sideButtons.forEach((button) => {
      button.disabled = preview.dataset.layout === "standard";
    });
    questionsOpen = false;
    updateQuestions();
  };

  if (document.startViewTransition && !reduceMotion.matches) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}

for (const button of layoutButtons) {
  button.disabled = false;
  button.addEventListener("click", () => {
    if (preview.dataset.layout !== button.dataset.layout) {
      updateView("layout", button.dataset.layout, layoutButtons);
    }
  });
}

for (const button of sideButtons) {
  button.disabled = false;
  button.addEventListener("click", () => {
    if (preview.dataset.side !== button.dataset.side) {
      updateView("side", button.dataset.side, sideButtons);
    }
  });
}

questionsToggle.disabled = false;
questionsToggle.addEventListener("click", () => {
  questionsOpen = !questionsOpen;
  updateQuestions();
  if (questionsOpen) questions.querySelector("summary").focus({ preventScroll: true });
});

preview.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && questionsOpen) {
    questionsOpen = false;
    updateQuestions();
    questionsToggle.focus();
  }
});
