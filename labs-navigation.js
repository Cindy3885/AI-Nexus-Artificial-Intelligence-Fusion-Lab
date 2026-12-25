
"use strict";

/* AI NEXUS: FOUR NEW LABS */

(() => {
  const menu = document.getElementById("experiments-menu");
  const status = document.getElementById("status");

  if (!menu || !status) {
    console.warn("AI Nexus: Homepage navigation or Status section not found.");
    return;
  }

  const experiments = [
    {
      number: "008",
      title: "Automation Studio",
      file: "automation.html",
      description: "Business workflows and automation."
    },
    {
      number: "009",
      title: "AI Data Intelligence Lab",
      file: "data-intelligence.html",
      description: "Explore data, patterns and insights."
    },
    {
      number: "010",
      title: "Model Evaluation Lab",
      file: "model-evaluation.html",
      description: "Compare and evaluate AI models."
    },
    {
      number: "011",
      title: "Knowledge Retrieval Lab",
      file: "knowledge-retrieval.html",
      description: "Search documents and retrieve knowledge."
    }
  ];

  /* Add the four new experiments to the existing dropdown */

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
        <small>${experiment.description}</small>
      </span>
    `;

    menu.appendChild(link);
  });

  /* Add one new section below the existing experiments,
     immediately above Status. */

  let section = document.getElementById("new-labs-section");

  if (!section) {
    section = document.createElement("section");
    section.id = "new-labs-section";
    section.className = "debate-preview marketing-preview";

    section.innerHTML = `
      <div class="debate-preview-copy">

        <div class="eyebrow">
          EXPANDING THE AI NEXUS LABORATORY
        </div>

        <h2>
          Explore our four<br>
          <em>new AI labs.</em>
        </h2>

        <p>
          Four new practical experiments expand the AI Nexus
          laboratory into new areas of applied artificial intelligence.
          Explore Automation Studio for workflow design and routing,
          AI Data Intelligence Lab for data analysis and insights,
          Model Evaluation Lab for comparing AI model responses,
          and Knowledge Retrieval Lab for searching and retrieving
          information from your own documents.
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
          Four standalone experiments. One dedicated place to explore them.
        </small>

      </div>

      <div class="debate-preview-visual"
           aria-label="Four new AI Nexus laboratories">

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

    status.parentNode.insertBefore(section, status);
  }
})();
