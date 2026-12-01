# ADR-0009: AORMS-AI: model runtimes as services, tools owned by each application

Status: **Accepted 2026-12-01** (owner approved the plan with its recommendations) · Date: 2026-12-01 · Index: [README.md](README.md)

## Context

Four AI runtimes exist (Ollama/llama3.2 for ESTI; OLMo 3 7B via llama-server for AORMS-Works/AORMS-Works; Qwen3-1.7B in-process in AORMS-Works;
the OLMo fine-tuning pipeline). Two governed tool layers exist (AORMS-Works `agent`, the desktop hub `office-agent`), both validating every proposed
call and auditing it.

## Decision

- Model runtime: an OpenAI-compatible HTTP endpoint run by the organisation (llama.cpp `llama-server` or Ollama, both already used),
  local to a Works PC or on the organisation's server; cloud models only if the organisation enables them.
- Tools: each application exposes its own tools through MCP with schema validation, permission checks as the signed-in user, confirmation
  for writes and an audit log (the existing `agent` and `office-agent` patterns). Models never touch databases or files directly.
- Retrieval (RAG) runs inside AORMS Server over data the user may read; embeddings are stored in the organisation's PostgreSQL
  (`pgvector`, proposed; needs evaluation).
- Hub: lightweight models; Works: larger local model plus engine-backed tools (drawing interpretation, quantities); Mobile: calls the
  Hub's AI endpoints, no local model.
- `AORMS-AI` becomes AORMS-AI's training and evaluation repository.

## Alternatives considered

One shared model inside every app (rejected: duplicated weights and runtimes).

## Consequences

One runtime contract, permissioned tools, no AI holds business data ([AORMS_AI](../03-products/AORMS_AI.md)).
