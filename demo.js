const preview = document.querySelector(".preview");
const layoutButtons = [...document.querySelectorAll("button[data-layout]")];
const sideButtons = [...document.querySelectorAll("button[data-side]")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateView(control, value, buttons) {
  const apply = () => {
    preview.dataset[control] = value;
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset[control] === value));
    });
    sideButtons.forEach((button) => {
      button.disabled = preview.dataset.layout === "standard";
    });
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
