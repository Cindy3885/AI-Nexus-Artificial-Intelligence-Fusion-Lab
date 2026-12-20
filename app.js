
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

function createResponseCard(provider, member) {
  const card = document.createElement("article");
  card.className = "response-card";

  const role = document.createElement("div");
  role.className = "role";
  role.textContent = `${provider} · ${member.role}`;

  const heading = document.createElement("h3");
  heading.textContent = member.title;

  const paragraph = document.createElement("p");
  paragraph.textContent = member.response;

  card.append(role, heading, paragraph);

  return card;
}

function renderCouncil(data) {
  responseGrid.replaceChildren();

  const verdicts = [];

  data.models.forEach((model) => {
    if (model.status === "success") {
      model.perspectives.forEach((member) => {
        responseGrid.append(
          createResponseCard(model.provider, member)
        );
      });

      verdicts.push({
        provider: model.provider,
        title: model.verdict.title,
        copy: model.verdict.copy
      });

    } else {
      const card = document.createElement("article");
      card.className = "response-card";

      const role = document.createElement("div");
      role.className = "role";
      role.textContent = model.provider;

      const heading = document.createElement("h3");
      heading.textContent = "Connection unavailable";

      const paragraph = document.createElement("p");
      paragraph.textContent =
        model.error || "This provider could not respond.";

      card.append(role, heading, paragraph);
      responseGrid.append(card);
    }
  });

  verdictTitle.textContent = "THREE MODELS. INDEPENDENT VERDICTS.";

  verdictCopy.replaceChildren();

  verdicts.forEach((item) => {
    const heading = document.createElement("strong");
    heading.textContent = `${item.provider} — ${item.title}`;

    const paragraph = document.createElement("p");
    paragraph.textContent = item.copy;
    paragraph.style.marginTop = "7px";
    paragraph.style.marginBottom = "18px";

    verdictCopy.append(heading, paragraph);
  });

  if (verdicts.length === 0) {
    verdictCopy.textContent =
      "No provider returned a usable verdict.";
  }

  consensus.textContent =
    `${data.successful} of ${data.total} independent AI models responded`;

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
    const timeout = setTimeout(
      () => controller.abort(),
      55_000
    );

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
      !Array.isArray(data.models) ||
      typeof data.successful !== "number"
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
  charCount.textContent =
    `${questionInput.value.length} / ${MAX_QUESTION_LENGTH}`;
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
