const exampleControls = document.querySelector("[data-example-controls]");
const layoutControls = document.querySelector("[data-layout-controls]");
const exampleButtons = exampleControls.querySelectorAll("button");
const layoutButtons = layoutControls.querySelectorAll("button");
const examples = document.querySelectorAll("[data-example]");
let selectedExample = examples[0];
let selectedLayout = "right";

function renderComparison(animate = false) {
  const captures = [...selectedExample.querySelectorAll("[data-capture]")];
  const captureByLayout = new Map(captures.map((capture) => [capture.dataset.capture, capture]));

  if (!captureByLayout.has(selectedLayout)) {
    selectedLayout = "right";
  }

  for (const example of examples) {
    example.hidden = example !== selectedExample;
  }

  for (const button of exampleButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.exampleButton === selectedExample.dataset.example));
  }

  for (const button of layoutButtons) {
    const capture = captureByLayout.get(button.dataset.layout);
    button.hidden = !capture;
    button.setAttribute("aria-pressed", String(button.dataset.layout === selectedLayout));
    if (capture) {
      button.setAttribute("aria-controls", capture.id);
    } else {
      button.removeAttribute("aria-controls");
    }
  }

  for (const capture of captures) {
    const selected = capture.dataset.capture === selectedLayout;
    capture.hidden = !selected;
    capture.classList.toggle("is-selected", selected && animate);
  }
}

for (const button of exampleButtons) {
  button.addEventListener("click", () => {
    selectedExample = document.getElementById(button.getAttribute("aria-controls"));
    renderComparison(true);
  });
}

for (const button of layoutButtons) {
  button.addEventListener("click", () => {
    selectedLayout = button.dataset.layout;
    renderComparison(true);
  });
}

renderComparison();
exampleControls.hidden = false;
layoutControls.hidden = false;
