
"use strict";

/* AI NEXUS: EXPERIMENTS 008–011 */

(() => {
  const cardContainer = document.querySelector(".experiment-cards");
  const menu = document.getElementById("experiments-menu");
  const marketingSection = document.getElementById("marketing-preview");

  if (!cardContainer || !menu || !marketingSection) {
    console.error("AI Nexus: A required homepage element was not found.");
    return;
  }

  const experiments = [
    {
      number: "008",
      title: "Automation Studio",
      file: "automation.html",
      description: "Explore workflow design, enquiry classification, prioritisation, routing and human approval.",
      detail: "Workflow automation · Human approval"
    },
    {
      number: "009",
      title: "AI Data Intelligence Lab",
      file: "data-intelligence.html",
      description: "Upload data, explore statistics, identify patterns and turn raw information into useful insights.",
      detail: "Data analysis · Patterns · Insights"
    },
    {
      number: "010",
      title: "Model Evaluation Lab",
      file: "model-evaluation.html",
      description: "Compare AI model responses, examine their differences and record your own evaluations.",
      detail: "Model comparison · Evaluation"
    },
    {
      number: "011",
      title: "Knowledge Retrieval Lab",
      file: "knowledge-retrieval.html",
      description: "Build a searchable knowledge library and retrieve relevant information from your documents.",
      detail: "Knowledge library · Search · Retrieval"
    }
  ];

  /* 1. ADD FOUR CARDS TO THE EXISTING TOP CARD COLLECTION */

  experiments.forEach(experiment => {
    const id = `experiment-card-${experiment.number}`;

    if (document.getElementById(id)) return;

    const card = document.createElement("a");
    card.id = id;
    card.className = "experiment-card";
    card.href = experiment.file;

    card.innerHTML = `
      <div class="experiment-card-top">
        <span class="experiment-card-number">
          EXPERIMENT ${experiment.number}
        </span>
        <span class="tag experimental">EXPERIMENTAL</span>
      </div>

      <h3>${experiment.title}</h3>

      <p>${experiment.description}</p>

      <div class="experiment-card-bottom">
        <small>${experiment.detail}</small>
        <span class="experiment-card-link">Enter experiment ↗</span>
      </div>
    `;

    cardContainer.appendChild(card);
  });

  /* Update the heading and introduction for all eleven cards */

  const heading = document.querySelector(
    "#experiment-map .section-head h2"
  );

  if (heading) {
    heading.innerHTML = "Eleven experiments.<br><em>One connected lab.</em>";
  }

  const intro = document.querySelector(
    "#experiment-map .section-head > p"
  );

  if (intro) {
    intro.textContent =
      "Eleven practical experiments explore multi-model reasoning, agent collaboration, creative AI, business automation, data intelligence, model evaluation and knowledge retrieval. Select an experiment to enter its demonstration.";
  }

  /* 2. ADD FOUR INDIVIDUAL DROPDOWN ENTRIES */

  if (!document.getElementById("extended-labs-divider")) {
    const divider = document.createElement("div");
    divider.id = "extended-labs-divider";
    divider.className = "dropdown-divider";
    menu.appendChild(divider);
  }

  experiments.forEach(experiment => {
    const id = `experiment-menu-${experiment.number}`;

    if (document.getElementById(id)) return;

    const link = document.createElement("a");
    link.id = id;
    link.href = experiment.file;

    link.innerHTML = `
      <span class="dropdown-number">${experiment.number}</span>
      <span class="dropdown-copy">
        <strong>${experiment.title}</strong>
        <small>${experiment.detail}</small>
      </span>
    `;

    menu.appendChild(link);
  });

  /* 3. ADD ONE PROMOTIONAL SECTION AFTER EXPERIMENT 007 */

  if (!document.getElementById("new-labs-section")) {
    const section = document.createElement("section");

    section.id = "new-labs-section";
    section.className = "debate-preview marketing-preview";

    section.innerHTML = `
      <div class="debate-preview-copy">

        <div class="eyebrow">
          EXPANDING THE AI NEXUS LABORATORY
        </div>

        <h2>
          Four new labs.<br>
          <em>Four more ways to explore AI.</em>
        </h2>

        <p>
          The AI Nexus laboratory is growing. Discover four additional
          hands-on experiments: Automation Studio explores workflow
          design and routing; AI Data Intelligence Lab turns raw data
          into insights; Model Evaluation Lab compares AI model
          responses; and Knowledge Retrieval Lab explores searchable
          document libraries. Each experiment has its own dedicated
          interactive environment.
        </p>

        <div class="debate-preview-meta">
          <span>008 · AUTOMATION</span>
          <span>009 · DATA INTELLIGENCE</span>
          <span>010 · MODEL EVALUATION</span>
          <span>011 · KNOWLEDGE RETRIEVAL</span>
        </div>

        <a class="debate-launch" href="labs.html">
          Explore the Four New Labs <b>↗</b>
        </a>

        <small class="debate-preview-note">
          Four standalone experiments. Explore all four in one place.
        </small>

      </div>

      <div class="debate-preview-visual"
           aria-label="Four additional AI Nexus experiments">

        <div class="marketing-orb">
          <span>008</span>
          <b>FLOW</b>
          <small>AUTOMATION</small>
        </div>

        <div class="marketing-orb">
          <span>009</span>
          <b>DATA</b>
          <small>INTELLIGENCE</small>
        </div>

        <div class="marketing-orb">
          <span>010</span>
          <b>MODEL</b>
          <small>EVALUATION</small>
        </div>

        <div class="marketing-orb">
          <span>011</span>
          <b>KNOWLEDGE</b>
          <small>RETRIEVAL</small>
        </div>

      </div>
    `;

    marketingSection.insertAdjacentElement("afterend", section);
  }

})();
