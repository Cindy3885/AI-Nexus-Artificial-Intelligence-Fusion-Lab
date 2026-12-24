const oracleForm = document.querySelector("#oracle-form");
const oracleYear = document.querySelector("#oracle-year");
const oracleQuestion = document.querySelector("#oracle-question");
const oracleSubmit = document.querySelector("#oracle-submit");
const oracleStatus = document.querySelector("#oracle-status");
const oracleLoading = document.querySelector("#oracle-loading");
const oracleResults = document.querySelector("#oracle-results");
const oracleError = document.querySelector("#oracle-error");

const oracleCount = document.querySelector("#oracle-count");
const oracleDownload = document.querySelector("#oracle-download");
const oracleAgain = document.querySelector("#oracle-again");

let latestOracleReading = null;

function updateQuestionCount() {
  oracleCount.textContent = `${oracleQuestion.value.length} / 500`;
}

oracleQuestion.addEventListener("input", updateQuestionCount);

function showOracleError(message) {
  oracleError.textContent = message;
  oracleError.classList.remove("hidden");
  oracleResults.classList.add("hidden");
}

function addReadingText(container, content) {
  container.replaceChildren();

  const paragraphs = String(content)
    .split(/\n+/)
    .map(line => line.trim())
    .filter(Boolean);

  paragraphs.forEach(line => {
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    container.append(paragraph);
  });
}

function setOracleBusy(busy) {
  oracleSubmit.disabled = busy;

  const buttonText = oracleSubmit.querySelector("span");

  if (buttonText) {
    buttonText.textContent = busy
      ? "Consulting the Two Oracles..."
      : "Consult the Two Oracles";
  }

  oracleLoading.classList.toggle("hidden", !busy);

  oracleStatus.textContent = busy
    ? "Connecting to Quain and Mistral through Cloudflare Workers AI. Both independent readings are being prepared."
    : "Your question stays in this session. Nothing is saved to an AI Nexus database.";

  const loadingText = oracleLoading.querySelector("small");

  if (loadingText) {
    loadingText.textContent = busy
      ? "Calling Quain and Mistral. Their readings are being prepared independently..."
      : "";
  }
}

// Update the existing page labels without requiring an index.html replacement.
function updateOracleLabels() {
  const quainHeading = document.querySelector(
    ".gwen-reading .oracle-persona h3"
  );

  if (quainHeading) {
    quainHeading.textContent = "QUAIN";
  }

  const loadingText = oracleLoading.querySelector("small");

  if (loadingText) {
    loadingText.textContent =
      "Quain and Mistral are ready to be consulted...";
  }

  const buttonText = oracleSubmit.querySelector("span");

  if (buttonText) {
    buttonText.textContent = "Consult the Two Oracles";
  }
}

updateOracleLabels();

oracleForm.addEventListener("submit", async event => {
  event.preventDefault();

  const birthYear = Number(oracleYear.value);
  const question = oracleQuestion.value.trim();
  const currentYear = new Date().getFullYear();

  if (
    !Number.isInteger(birthYear) ||
    birthYear < 1900 ||
    birthYear > currentYear
  ) {
    oracleYear.focus();
    showOracleError(
      `Please enter a valid birth year between 1900 and ${currentYear}.`
    );
    return;
  }

  if (!question) {
    oracleQuestion.focus();
    showOracleError("Please enter a question for the Oracles.");
    return;
  }

  if (question.length > 500) {
    showOracleError("Please keep your question under 500 characters.");
    return;
  }

  oracleError.classList.add("hidden");
  oracleResults.classList.add("hidden");

  latestOracleReading = null;
  setOracleBusy(true);

  try {
    const response = await fetch("/api/oracle", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        birthYear,
        question
      })
    });

    let data;

    try {
      data = await response.json();
    } catch {
      throw new Error(
        "The Oracle Room received an unreadable response. Please try again."
      );
    }

    if (!response.ok) {
      throw new Error(
        data.error ||
        "The Oracle Room could not complete the readings."
      );
    }

    if (
      !data.readings?.quain?.text ||
      !data.readings?.mistral?.text ||
      !data.synthesis?.text
    ) {
      throw new Error(
        "The Oracle Room returned an incomplete reading."
      );
    }

    latestOracleReading = data;

    addReadingText(
      document.querySelector("#gwen-reading"),
      data.readings.quain.text
    );

    addReadingText(
      document.querySelector("#mistral-reading"),
      data.readings.mistral.text
    );

    addReadingText(
      document.querySelector("#oracle-synthesis"),
      data.synthesis.text
    );

    oracleResults.classList.remove("hidden");

    oracleResults.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  } catch (error) {
    showOracleError(
      error.message ||
      "A connection problem occurred. Please try again."
    );

  } finally {
    setOracleBusy(false);
  }
});

oracleDownload.addEventListener("click", () => {
  if (!latestOracleReading) {
    return;
  }

  const blob = new Blob(
    [JSON.stringify(latestOracleReading, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download =
    `ai-nexus-oracle-reading-${new Date()
      .toISOString()
      .replace(/[:.]/g, "-")}.json`;

  document.body.append(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
});

oracleAgain.addEventListener("click", () => {
  oracleResults.classList.add("hidden");
  oracleError.classList.add("hidden");

  latestOracleReading = null;

  oracleQuestion.value = "";
  updateQuestionCount();

  oracleQuestion.focus();

  document.querySelector("#oracle").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});
