
const oracleForm = document.querySelector("#oracle-form");
const oracleYear = document.querySelector("#oracle-year");
const oracleQuestion = document.querySelector("#oracle-question");
const oracleSubmit = document.querySelector("#oracle-submit");
const oracleStatus = document.querySelector("#oracle-status");
const oracleLoading = document.querySelector("#oracle-loading");
const oracleResults = document.querySelector("#oracle-results");
const oracleError = document.querySelector("#oracle-error");
const oracleCount = document.querySelector("#oracle-count");

let latestOracleReading = null;

const ORACLE_MAX_LENGTH = 500;

oracleQuestion.addEventListener("input", () => {
  oracleCount.textContent =
    `${oracleQuestion.value.length} / ${ORACLE_MAX_LENGTH}`;
});

function showOracleError(message) {
  oracleError.textContent = message;
  oracleError.classList.remove("hidden");
  oracleResults.classList.add("hidden");

  oracleStatus.textContent = "The Oracle Room could not complete the reading.";
}

function clearOracleError() {
  oracleError.textContent = "";
  oracleError.classList.add("hidden");
}

function addReadingText(container, content) {
  if (!container) return;

  container.replaceChildren();

  const paragraphs = String(content || "")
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

  if (busy) {
    oracleStatus.textContent =
      "Connecting Quain through Groq and Mistral through NVIDIA. Both Oracles are preparing independent readings...";
  }
}

function setOraclePersonaLabels() {
  const quainHeading = document.querySelector(
    ".gwen-reading .oracle-persona h3"
  );

  const mistralHeading = document.querySelector(
    ".mistral-reading .oracle-persona h3"
  );

  if (quainHeading) {
    quainHeading.textContent = "QUAIN";
  }

  if (mistralHeading) {
    mistralHeading.textContent = "MISTRAL";
  }
}

function displayProviderInformation(data) {
  const quainCard = document.querySelector(".gwen-reading");
  const mistralCard = document.querySelector(".mistral-reading");

  if (quainCard) {
    let label = quainCard.querySelector(".oracle-provider-label");

    if (!label) {
      label = document.createElement("p");
      label.className = "oracle-provider-label";
      quainCard.querySelector(".oracle-persona")?.append(label);
    }

    if (label) {
      label.textContent =
        `Powered by ${data.providers?.quain?.provider || "Groq"}`;
    }
  }

  if (mistralCard) {
    let label = mistralCard.querySelector(".oracle-provider-label");

    if (!label) {
      label = document.createElement("p");
      label.className = "oracle-provider-label";
      mistralCard.querySelector(".oracle-persona")?.append(label);
    }

    if (label) {
      label.textContent =
        `Powered by ${data.providers?.mistral?.provider || "NVIDIA"}`;
    }
  }
}

function validateOracleInput() {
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

    return null;
  }

  if (!question) {
    oracleQuestion.focus();
    showOracleError("Please enter a question for the Oracles.");
    return null;
  }

  if (question.length > ORACLE_MAX_LENGTH) {
    showOracleError(
      `Please keep your question under ${ORACLE_MAX_LENGTH} characters.`
    );

    return null;
  }

  return { birthYear, question };
}

oracleForm.addEventListener("submit", async event => {
  event.preventDefault();

  const input = validateOracleInput();

  if (!input) return;

  clearOracleError();
  oracleResults.classList.add("hidden");
  latestOracleReading = null;

  setOraclePersonaLabels();
  setOracleBusy(true);

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    70000
  );

  try {
    const response = await fetch("/api/oracle", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(input),
      signal: controller.signal
    });

    let data;

    try {
      data = await response.json();
    } catch {
      throw new Error(
        `The Oracle server returned an unreadable response (HTTP ${response.status}).`
      );
    }

    if (!response.ok) {
      throw new Error(
        data.error ||
        `The Oracle request failed with HTTP ${response.status}.`
      );
    }

    if (
      !data.readings?.quain?.text ||
      !data.readings?.mistral?.text ||
      !data.synthesis?.text
    ) {
      console.error("Incomplete Oracle response:", data);

      throw new Error(
        "The providers responded, but the Oracle Room received an incomplete reading. Please try again."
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

    displayProviderInformation(data);

    oracleResults.classList.remove("hidden");

    oracleStatus.textContent =
      "Both Oracles have completed their readings. Quain responded through Groq, Mistral through NVIDIA.";

    oracleResults.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  } catch (error) {
    console.error("Oracle frontend error:", error);

    if (error.name === "AbortError") {
      showOracleError(
        "The Oracle Room timed out while waiting for Groq or NVIDIA. Please try again."
      );
    } else {
      showOracleError(
        error.message ||
        "A connection problem occurred. Please try again."
      );
    }

  } finally {
    clearTimeout(timeout);
    setOracleBusy(false);
  }
});

const downloadButton = document.querySelector("#oracle-download");

if (downloadButton) {
  downloadButton.addEventListener("click", () => {
    if (!latestOracleReading) return;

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
}

const againButton = document.querySelector("#oracle-again");

if (againButton) {
  againButton.addEventListener("click", () => {
    oracleResults.classList.add("hidden");
    clearOracleError();

    oracleQuestion.value = "";
    oracleCount.textContent = "0 / 500";
    latestOracleReading = null;

    oracleStatus.textContent =
      "Your question stays in this browser session. AI Nexus does not save Oracle submissions in a database.";

    oracleQuestion.focus();

    document.querySelector("#oracle").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
}

setOraclePersonaLabels();
