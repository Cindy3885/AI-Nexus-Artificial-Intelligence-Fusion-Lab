
const questionInput = document.querySelector("#question");
const askButton = document.querySelector("#ask-button");
const charCount = document.querySelector("#char-count");
const results = document.querySelector("#results");
const responseGrid = document.querySelector("#response-grid");
const verdictTitle = document.querySelector("#verdict-title");
const verdictCopy = document.querySelector("#verdict-copy");
const consensus = document.querySelector("#consensus");

const MAX_QUESTION_LENGTH = 400;

function setButtonState(loading) {
  askButton.disabled = loading;
  askButton.querySelector("span").textContent = loading
    ? "Consulting the Council…"
    : "Ask the Council";
}

function showError(message) {
  responseGrid.replaceChildren();

  const card = document.createElement("article");
  card.className = "response-card";

  const heading = document.createElement("h3");
  heading.textContent = "The Council is temporarily unavailable.";

  const paragraph = document.createElement("p");
  paragraph.textContent = message;

  card.append(heading, paragraph);
  responseGrid.append(card);

  verdictTitle.textContent = "THE COUNCIL NEEDS A MOMENT.";
  verdictCopy.textContent =
    "Your question is still worth asking. Please try again shortly.";

  consensus.textContent = "Connection issue · No verdict generated";

  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderCouncil(data) {
  responseGrid.replaceChildren();

  data.perspectives.forEach((member) => {
    const card = document.createElement("article");
    card.className = "response-card";

    const role = document.createElement("div");
    role.className = "role";
    role.textContent = member.role;

    const heading = document.createElement("h3");
    heading.textContent = member.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = member.response;

    card.append(role, heading, paragraph);
    responseGrid.append(card);
  });

  verdictTitle.textContent = data.verdict.title;
  verdictCopy.textContent = data.verdict.copy;

  consensus.textContent = "1 Groq AI model · 3 perspectives";

  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function askCouncil() {
  const question = questionInput.value.trim();

  if (!question) {
    questionInput.focus();
    questionInput.placeholder =
      "The Council requires at least one question...";
    return;
  }

  if (question.length > MAX_QUESTION_LENGTH) {
    showError("Please shorten your question to 400 characters or fewer.");
    return;
  }

  setButtonState(true);

  results.classList.add("hidden");

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30_000);

    let response;

    try {
      response = await fetch("/api/council", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question }),
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeout);
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || "The Council could not process your question."
      );
    }

    if (
      !Array.isArray(data.perspectives) ||
      data.perspectives.length !== 3 ||
      !data.verdict
    ) {
      throw new Error("The Council returned an incomplete response.");
    }

    renderCouncil(data);

  } catch (error) {
    console.error("AI Council error:", error);

    const message = error.name === "AbortError"
      ? "The Council took too long to respond. Please try again."
      : error.message || "A connection problem occurred. Please try again.";

    showError(message);

  } finally {
    setButtonState(false);
  }
}

// Character counter
questionInput.addEventListener("input", () => {
  charCount.textContent = `${questionInput.value.length} / ${MAX_QUESTION_LENGTH}`;
});

// Ask button
askButton.addEventListener("click", askCouncil);

// Keyboard shortcut
questionInput.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    askCouncil();
  }
});

// Suggested questions
document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    questionInput.value = button.textContent.trim();
    charCount.textContent =
      `${questionInput.value.length} / ${MAX_QUESTION_LENGTH}`;
    questionInput.focus();
  });
});

// Ask another question
document.querySelector("#ask-again").addEventListener("click", () => {
  results.classList.add("hidden");
  questionInput.focus();

  document.querySelector("#council").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

// Mobile navigation
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation"
  );
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});
