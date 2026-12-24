
const oracleForm = document.querySelector("#oracle-form");
const oracleYear = document.querySelector("#oracle-year");
const oracleQuestion = document.querySelector("#oracle-question");
const oracleSubmit = document.querySelector("#oracle-submit");
const oracleStatus = document.querySelector("#oracle-status");
const oracleLoading = document.querySelector("#oracle-loading");
const oracleResults = document.querySelector("#oracle-results");
const oracleError = document.querySelector("#oracle-error");

let latestOracleReading = null;

oracleQuestion.addEventListener("input", () => {
  document.querySelector("#oracle-count").textContent =
    `${oracleQuestion.value.length} / 500`;
});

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
  oracleSubmit.querySelector("span").textContent =
    busy ? "Consulting the Oracles..." : "Consult the Oracles";

  oracleLoading.classList.toggle("hidden", !busy);
  oracleStatus.textContent = busy
    ? "Connecting to Qwen and Mistral through Cloudflare Workers AI..."
    : "Your question stays in this session. Nothing is saved to an AI Nexus database.";
}

oracleForm.addEventListener("submit", async event => {
  event.preventDefault();

  const birthYear = Number(oracleYear.value);
  const question = oracleQuestion.value.trim();
  const currentYear = new Date().getFullYear();

  if (!Number.isInteger(birthYear) || birthYear < 1900 || birthYear > currentYear) {
    oracleYear.focus();
    showOracleError(`Please enter a valid birth year between 1900 and ${currentYear}.`);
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
  setOracleBusy(true);

  try {
    const response = await fetch("/api/oracle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ birthYear, question })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "The Oracle Room could not complete the readings.");
    }

    if (
      !data.readings?.gwen?.text ||
      !data.readings?.mistral?.text ||
      !data.synthesis?.text
    ) {
      throw new Error("The Oracle Room returned an incomplete reading.");
    }

    latestOracleReading = data;

    addReadingText(
      document.querySelector("#gwen-reading"),
      data.readings.gwen.text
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
      error.message || "A connection problem occurred. Please try again."
    );
  } finally {
    setOracleBusy(false);
  }
});

document.querySelector("#oracle-download").addEventListener("click", () => {
  if (!latestOracleReading) return;

  const blob = new Blob(
    [JSON.stringify(latestOracleReading, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `ai-nexus-oracle-reading-${new Date()
    .toISOString()
    .replace(/[:.]/g, "-")}.json`;

  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

document.querySelector("#oracle-again").addEventListener("click", () => {
  oracleResults.classList.add("hidden");
  oracleError.classList.add("hidden");
  oracleQuestion.value = "";
  document.querySelector("#oracle-count").textContent = "0 / 500";
  oracleQuestion.focus();

  document.querySelector("#oracle").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});
