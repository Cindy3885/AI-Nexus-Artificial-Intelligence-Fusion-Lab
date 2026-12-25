
"use strict";

/* AI NEXUS: EXTENDED LABS HOMEPAGE CONNECTION */

(() => {
  const cardContainer = document.querySelector(".experiment-cards");
  const menu = document.getElementById("experiments-menu");

  if (!cardContainer || !menu) {
    console.warn("AI Nexus labs navigation: required homepage elements not found.");
    return;
  }

  /* Add one homepage card */
  if (!document.getElementById("extended-labs-card")) {
    const card = document.createElement("a");
    card.id = "extended-labs-card";
    card.className = "experiment-card";
    card.href = "labs.html";

    card.innerHTML = `
      <div class="experiment-card-top">
        <span class="experiment-card-number">EXPERIMENTS 008–011</span>
        <span class="tag live">FOUR NEW LABS</span>
      </div>
      <h3>Explore the New Labs</h3>
      <p>Four additional interactive experiments covering business automation, data intelligence, model evaluation and knowledge retrieval.</p>
      <div class="experiment-card-bottom">
        <small>Automation · Data · Evaluation · Retrieval</small>
        <span class="experiment-card-link">Explore all four labs ↗</span>
      </div>
    `;

    cardContainer.appendChild(card);
  }

  /* Add one entry to the existing Experiments dropdown */
  if (!document.getElementById("extended-labs-menu-link")) {
    const divider = document.createElement("div");
    divider.className = "dropdown-divider";
    divider.id = "extended-labs-menu-divider";

    const link = document.createElement("a");
    link.id = "extended-labs-menu-link";
    link.href = "labs.html";

    link.innerHTML = `
      <span class="dropdown-number marketing-number">008–011</span>
      <span class="dropdown-copy">
        <strong>Explore the New Labs</strong>
        <small>Four additional interactive experiments.</small>
      </span>
    `;

    menu.appendChild(divider);
    menu.appendChild(link);

    link.addEventListener("click", () => {
      const dropdown = document.getElementById("experiments-dropdown");
      const toggle = document.getElementById("experiments-toggle");
      const nav = document.getElementById("main-nav");
      const menuToggle = document.getElementById("menu-toggle");

      dropdown?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
      nav?.classList.remove("open");

      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  /* Update the homepage introduction without changing its layout */
  const heading = document.querySelector("#experiment-map .section-head h2");
  if (heading) {
    heading.innerHTML = `Seven core experiments.<br><em>Four more labs to explore.</em>`;
  }

  const description = document.querySelector("#experiment-map .section-head > p");
  if (description) {
    description.textContent =
      "Explore the original seven AI experiments, then enter four additional laboratories covering automation, data intelligence, model evaluation and knowledge retrieval.";
  }
})();
