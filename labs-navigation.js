
"use strict";

/* AI NEXUS: EXPERIMENTS 008–011 */

(() => {
  const cardContainer = document.querySelector(".experiment-cards");
  const menu = document.getElementById("experiments-menu");

  if (!cardContainer || !menu) {
    console.warn("AI Nexus: experiment navigation elements not found.");
    return;
  }

  const experiments = [
    {
      number: "008",
      title: "Automation Studio",
      file: "automation.html",
      description: "Explore business workflow automation, enquiry classification, priority routing and human approval.",
      detail: "Workflow design · Routing · Approval",
      menuDescription: "Business workflows and automation."
    },
    {
      number: "009",
      title: "AI Data Intelligence Lab",
      file: "data-intelligence.html",
      description: "Upload data, explore statistics, identify patterns and turn raw information into useful findings.",
      detail: "Data analysis · Patterns · Insights",
      menuDescription: "Explore data, patterns and insights."
    },
    {
      number: "010",
      title: "Model Evaluation Lab",
      file: "model-evaluation.html",
      description: "Compare AI model responses, inspect differences and record your own evaluation.",
      detail: "Model comparison · Evaluation",
      menuDescription: "Compare and evaluate AI models."
    },
    {
      number: "011",
      title: "Knowledge Retrieval Lab",
      file: "knowledge-retrieval.html",
      description: "Build a searchable knowledge library and retrieve relevant passages from your documents.",
      detail: "Knowledge library · Search · Retrieval",
      menuDescription: "Search documents and retrieve knowledge."
    }
  ];

  /* Add four individual homepage cards */
  experiments.forEach((experiment) => {
    const id = `experiment-${experiment.number}`;

    if (document.getElementById(id)) return;

    const card = document.createElement("a");
    card.id = id;
    card.className = "experiment-card";
    card.href = experiment.file;

    card.innerHTML = `
      <div class="experiment-card-top">
        <span class="experiment-card-number">EXPERIMENT ${experiment.number}</span>
        <span class="tag live">NEW LAB</span>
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

  /* Add four individual entries to the existing dropdown */
  experiments.forEach((experiment) => {
    const id = `experiment-menu-${experiment.number}`;

    if (document.getElementById(id)) return;

    const link = document.createElement("a");
    link.id = id;
    link.href = experiment.file;

    link.innerHTML = `
      <span class="dropdown-number">${experiment.number}</span>
      <span class="dropdown-copy">
        <strong>${experiment.title}</strong>
        <small>${experiment.menuDescription}</small>
      </span>
    `;

    menu.appendChild(link);
  });

  /* Update the experiment section heading */
  const heading = document.querySelector(
    "#experiment-map .section-head h2"
  );

  if (heading) {
    heading.innerHTML =
      `Eleven experiments.<br><em>One connected lab.</em>`;
  }

  const description = document.querySelector(
    "#experiment-map .section-head > p"
  );

  if (description) {
    description.textContent =
      "Explore eleven practical AI experiments, from multi-model reasoning and agent collaboration to workflow automation, data intelligence, model evaluation and knowledge retrieval.";
  }
})();
