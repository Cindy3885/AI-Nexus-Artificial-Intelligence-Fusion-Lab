# Implementation Plan

## Phase 0 — Foundation
- [x] Create repository and responsive static interface.
- [x] Add locally generated entertainment demo.
- [x] Clearly label simulated responses as not live AI.
- [ ] Connect Cloudflare Pages to the repository.

## Phase 1 — Verify free access
For every provider, record free account/API availability, request and token limits, card requirement, data retention/training terms and API compatibility. No paid calls without explicit approval.

## Phase 2 — First live model
Choose one provider with a verified free API tier. Route requests through a Cloudflare Worker, store the key as a Worker secret, validate input, limit requests and return safe errors. Keep local demo as fallback.

## Phase 3 — Multi-model comparison
Add providers only when free access is verified. Send the same question to each, identify provider/model, compare agreement and disagreement, and label the consolidated assessment as application-generated.

## Phase 4 — Research and knowledge experiments
Explore Perplexity, NotebookLM, Microsoft Copilot, Hugging Face and Notion through practical documented experiments. Do not invent integrations where no suitable API exists.

## Phase 5 — Controlled agent workflow
Explore CrewAI and LangGraph. Implement one small bounded workflow if it can be run within free limits. Use least privilege, human approval for consequential actions and safe activity logging.

## Phase 6 — Security and portfolio finish
Maintain the risk register, run harmless controlled security tests, document mitigations and limitations, and complete the technology directory, learning log, architecture diagram, screenshots and README.

## Scope protection
No accounts, payments, database, persistent chat history or complex autonomous infrastructure in the first version unless a demonstrated need emerges.
