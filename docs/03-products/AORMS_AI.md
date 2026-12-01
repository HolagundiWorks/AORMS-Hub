# AORMS-AI

Status: **Proposed** · Shared intelligence foundation · Decision: [ADR-0009](../08-decisions/ADR-0009-ai-architecture.md)

## Existing AI implementations (audit)

| Where | What | Model | State |
|---|---|---|---|
| AORMS `web/lib/ai` (ESTI) | Chat, agent loop with tools, RAG (`lib/rag`), "phraser" for drafting text | Ollama, default `llama3.2` (env `OLLAMA_MODEL`) | Implemented |
| AORMS-Works `Office.Ai` | Local model host on `127.0.0.1:8742`, serves AORMS-Works | OLMo 3 7B Instruct via `llama-server` | Implemented; assistant disconnected in AORMS-Works (2026-11-28) |
| AORMS-Works `llm` + `agent` | In-process model; strict tool-call parsing, schema validation, confirmation, audit; planned tools refused | Qwen3-1.7B via llama.cpp | Implemented |
| AORMS-Works `mcp` | MCP server over the CAD commands (headless or a running app) | — (for external agents) | Implemented |
| the desktop hub `office-agent` | Governed read-only tools over office records + MCP server; results marked untrusted, size-capped, audited | — | Implemented |
| `AORMS-AI` (AORMS-AI) | Fine-tuning pipeline for tool calls; dataset adapters; GGUF export | OLMo 3 7B (QLoRA); smoke model | Pipeline implemented; 7B not trained (`olmo_7b_trained: false`) |

## Proposed architecture

```mermaid
flowchart LR
    subgraph Apps
        H[AORMS-Hub] --> GW
        M[AORMS-Mobile] --> GW
        W[AORMS-Works] --> LGW
    end
    subgraph Server[AORMS Server]
        GW[AI gateway<br/>/ai/chat, /ai/search] --> RAG[Retrieval<br/>permission-filtered]
        GW --> TH[Tool host<br/>Hub tools via MCP]
        GW --> ME[Model endpoint<br/>OpenAI-compatible]
        RAG --> DB[(PostgreSQL<br/>embeddings, proposed pgvector)]
        TH --> API[/v1 domain API as the caller/]
    end
    subgraph PC[Works PC]
        LGW[Works assistant] --> LT[Works tools via MCP<br/>CAD commands, take-off, estimate]
        LGW --> LME[Local model endpoint<br/>llama.cpp]
    end
    TRAIN[aorms-ai repo<br/>training, evaluation, export] -. GGUF .-> LME & ME
```

| App | Compute profile | Model location | Typical tasks |
|---|---|---|---|
| AORMS-Hub | Lightweight, context-aware | Organisation server | Project knowledge, document retrieval, drafting letters and minutes, workflow suggestions |
| AORMS-Works | Heavier reasoning, domain tools | Local PC (GPU optional) or organisation server | Drawing interpretation, quantity extraction, estimation checks, technical calculations via engine commands |
| AORMS-Mobile | Consumer only | Through the Hub's gateway | Ask about a project, summarise site records, voice notes to text (proposed) |

## Rules

1. Models propose; tools act; engines compute; people approve writes (existing `agent`/`office-agent` behaviour).
2. Tools run as the signed-in user with that user's permissions; results are marked untrusted and size-limited.
3. Retrieval filters by organisation and project scope before ranking.
4. Local models by default; cloud models only when the organisation enables them (Q-11).
5. One runtime contract (OpenAI-compatible HTTP) so llama.cpp and Ollama are interchangeable; no app embeds its own copy of the weights
   except where offline Works use requires a local file.
