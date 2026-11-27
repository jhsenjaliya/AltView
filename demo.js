const controls = document.querySelector("#demo .segments");
const layoutButtons = controls.querySelectorAll("button[data-layout]");
const captures = document.querySelectorAll("#demo [data-capture]");

function showLayout(layout) {
  for (const button of layoutButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.layout === layout));
  }

  for (const capture of captures) {
    const selected = capture.dataset.capture === layout;
    capture.hidden = !selected;
    capture.classList.toggle("is-selected", selected);
  }
}

for (const button of layoutButtons) {
  button.addEventListener("click", () => showLayout(button.dataset.layout));
}

showLayout("altview");
controls.hidden = false;
