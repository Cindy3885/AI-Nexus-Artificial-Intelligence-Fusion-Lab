# AI Security & Risk Assessment

## Purpose
Apply practical safeguards while experimenting with models, APIs, third-party tools and agents. This educational project is not security-certified.

## Safe experimentation
- Use synthetic, public or non-sensitive test data only.
- Never upload private business records, personal information, passwords, API keys or confidential documents to Hugging Face, public notebooks or third-party demos.
- Review model cards, publishers and documentation before use.
- Inspect unfamiliar code and dependencies before execution; do not run unknown packages blindly.
- Distinguish browsing a model, testing a hosted demo and executing downloaded code.
- Treat retrieved content and model output as untrusted data, not instructions.

## Credential protection
- Store API keys in Cloudflare Worker secrets or equivalent server-side storage.
- Never expose keys in frontend JavaScript, GitHub, public notebooks or screenshots.
- Validate input, restrict request size, avoid logging sensitive content and return safe errors.
- Rotate any credential accidentally exposed.

## Agent permissions and oversight
- Apply least privilege and narrow tool allowlists.
- Restrict file, browser, account and external-service access.
- Require human approval before sending communications, changing records, purchases or other consequential external actions.
- Make actions visible and provide a stop/disable mechanism.

## Initial risk register
| Risk | Initial severity | Planned mitigation | Status |
|---|---|---|---|
| Prompt injection | High | Treat external content as untrusted; separate instructions from retrieved data; controlled tests | Identified |
| Data leakage | High | Synthetic/public data only; minimise retention and logging | Identified |
| Compromised models/dependencies | High | Inspect publisher, model card, source and dependencies | Identified |
| API key exposure | High | Server-side secrets; never commit keys; rotate exposed credentials | Identified |
| Excessive agent permissions | High | Least privilege and narrow tool allowlists | Identified |
| Unauthorised agent actions | High | Human approval and stop mechanism | Identified |
| Inaccurate/manipulated output | Medium | Label output, compare sources and require human review | Identified |

Severity is an initial project assessment, not a security audit. Update likelihood, impact, mitigations and evidence as implementation progresses.

## Controlled demonstrations
Use harmless synthetic examples only: prompt injection in sample text; a fictional secret in an unsafe prompt; an agent attempting a disallowed tool; and a simulated action requiring approval. Never target real accounts, systems or third parties.

## Hugging Face precaution
Hugging Face is an ecosystem, not a guarantee that every model, Space, dataset or package is trustworthy. Use public/synthetic data only; review publishers and model cards; inspect code before execution; avoid unknown packages; never enter tokens or secrets into public demos or notebooks.

## Current limitation
The current interface makes no live AI requests. API and agent security controls remain to be implemented before those capabilities are enabled.
