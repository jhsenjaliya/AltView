const comparisonTemplate = document.getElementById("image-comparison-template");
const exampleControls = document.querySelector("[data-example-controls]");
const layoutControls = document.querySelector("[data-layout-controls]");
const exampleButtons = exampleControls.querySelectorAll("button");
const layoutButtons = layoutControls.querySelectorAll("button");
const examples = document.querySelectorAll("[data-example]");
let selectedExample = examples[0];
let selectedLayout = selectedExample.dataset.defaultLayout || "right";

function addImageComparison(fallback, before, beforeLabel, afterLabel, id, onReady) {
  if (!window.juxtapose || document.getElementById(id)) {
    return;
  }

  const comparison = comparisonTemplate.content.firstElementChild.cloneNode(true);
  const mount = comparison.querySelector("[data-juxtapose-mount]");
  const range = comparison.querySelector("input");
  const after = fallback.matches("img") ? fallback : fallback.querySelector("img");
  mount.id = id;
  comparison.querySelector("[data-before-label]").textContent = beforeLabel;
  comparison.querySelector("[data-after-label]").textContent = afterLabel;
  range.setAttribute("aria-label", `Compare ${beforeLabel} with ${afterLabel}`);
  fallback.before(comparison);

  new window.juxtapose.JXSlider(`#${id}`, [
    { src: before.src },
    { src: after.src },
  ], {
    animate: false,
    showLabels: false,
    startingPosition: range.value,
    callback(slider) {
      // Use Juxtapose to reveal the images and the native range for touch and keyboard input.
      slider.controller.tabIndex = -1;
      slider.labCredit.remove();
      slider.slider.setAttribute("aria-hidden", "true");

      function updateReveal() {
        const value = Number(range.value);
        slider.updateSlider(value, false);
        // Juxtapose's update method excludes the exact endpoints.
        if (value === 0 || value === 100) {
          slider.handle.style.left = slider.leftImage.style.width = `${value}%`;
          slider.rightImage.style.width = `${100 - value}%`;
        }
        range.setAttribute("aria-valuetext", `${value}% ${beforeLabel}, ${100 - value}% ${afterLabel}`);
      }

      range.addEventListener("input", updateReveal);
      updateReveal();
      comparison.hidden = false;
      after.hidden = true;
      onReady?.();
    },
  });
}

function renderComparison(animate = false) {
  const captures = [...selectedExample.querySelectorAll("[data-capture]")];
  const captureByLayout = new Map(captures.map((capture) => [capture.dataset.capture, capture]));
  const beforeLabel = selectedExample.dataset.beforeLabel || "Google default";

  if (!captureByLayout.has(selectedLayout)) {
    selectedLayout = selectedExample.dataset.defaultLayout
      || captures.find((capture) => capture.dataset.capture !== "stacked")?.dataset.capture
      || "stacked";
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
    if (button.dataset.layout === "stacked") {
      const labelNode = button.querySelector("[data-default-button-label]");
      if (labelNode) {
        labelNode.textContent = beforeLabel;
      }
    }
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

  if (selectedLayout !== "stacked") {
    const capture = captureByLayout.get(selectedLayout);
    const defaultImage = captureByLayout.get("stacked").querySelector("img");
    const label = capture.querySelector(".capture-name").textContent.replace(/^·\s*/, "");
    addImageComparison(capture.querySelector("a"), defaultImage, beforeLabel, label, `${capture.id}-comparison`);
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

const hero = document.querySelector("[data-hero-comparison]");
addImageComparison(hero.querySelector(".hero-image"), examples[0].querySelector('[data-capture="stacked"] img'),
  "Google default", "Overview right", "hero-image-comparison", () => {
    hero.querySelector("[data-hero-fallback]").hidden = true;
    hero.querySelector("[data-hero-instruction]").hidden = false;
  });

renderComparison();
exampleControls.hidden = false;
layoutControls.hidden = false;
