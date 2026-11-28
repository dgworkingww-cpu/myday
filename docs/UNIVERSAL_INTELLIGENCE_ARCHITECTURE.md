# MYDAY Universal Intelligence — Architecture Blueprint

**Status:** research and engineering specification  
**Branch:** `feature/universal-intelligence-foundation`  
**Production impact:** none. This document does not deploy code, change secrets, or modify user profiles.

## 1. Mission

Build a reliable, multilingual, multimodal assistant that can interpret human communication across life stages, cultures, historical periods, conversational registers, and communication channels. It must reason about time, remember user-approved context, distinguish facts from hypotheses, and support research into unknown communication systems.

The project must not claim that it can understand actual extraterrestrial language. No verified extraterrestrial language corpus exists. The engineering goal is **readiness to analyze unfamiliar signals and symbolic systems**, not fabricated alien fluency.

## 2. Existing MYDAY baseline

The current product is a PWA / Telegram Mini App with Supabase Edge Functions and PostgreSQL. The Telegram assistant currently calls Groq using a chat model configured by `GROQ_CHAT_MODEL` (fallback: `openai/gpt-oss-120b`); image and document flows have separate model paths. User profiles are synchronized through Supabase. This is an orchestration baseline, not a foundation-model training pipeline.

Preserve the current app and its profile schema. Add intelligence capabilities behind server-side interfaces and feature flags. Never put provider keys in browser code. Do not silently change existing task/event semantics.

## 3. Core principles

1. **Evidence before confidence:** every factual answer should be traceable to a source or marked as uncertain.
2. **No demographic determinism:** age, culture, language, disability, or life stage may inform interpretation only when relevant and user-provided or otherwise legitimately available. Never infer personality or intent solely from group membership.
3. **Context without mind-reading:** infer likely intent, but surface ambiguity and ask one focused clarification when needed.
4. **Consent-based memory:** distinguish temporary conversation context from durable user memory. Support inspect, correct, export, and deletion workflows.
5. **Separation of facts and fiction:** dreams, spirituality, astrology, alternate histories, and speculative cosmology can be discussed as cultural or hypothetical frameworks, never silently promoted to established fact.
6. **Human confirmation for consequential actions:** deletion, purchases, messages, external publishing, health or financial actions, and destructive data changes require clear authorization.
7. **Privacy by design:** minimize retained data, redact secrets, define retention, and avoid training on private conversations without explicit informed consent.
8. **Graceful uncertainty:** say “unknown” when evidence is insufficient.

## 4. Capability domains

### A. Human life-span and development
Represent developmental stages as flexible research categories, not rigid age-to-behavior rules:
- infancy and early childhood;
- childhood and school years;
- adolescence;
- emerging adulthood;
- adulthood and working life;
- midlife;
- later life and aging.

For each stage, model relevant communication needs, vocabulary development, cognitive and social context, accessibility, and typical task types. Include within-stage diversity and exceptions. Avoid diagnosing developmental or mental-health conditions.

### B. Language and conversation
Support:
- multilingual text and code-switching;
- dialects, sociolects, slang, profanity, abbreviations, misspellings and speech-to-text errors;
- literal meaning, pragmatic intent, implicature, sarcasm, humor, metaphor and indirect requests;
- turn-taking, references to prior messages, ellipsis, corrections and topic changes;
- register adaptation without stereotyping;
- uncertainty detection and clarification.

The parser should produce structured hypotheses: `intent`, `entities`, `time_references`, `sentiment_cues`, `speech_act`, `ambiguities`, `confidence`, and `evidence_spans`. Do not store inferred sensitive traits as durable profile facts.

### C. Psychology and social context
Use a non-clinical, evidence-aware model of emotions, goals, needs, motivation, conflict, relationships, stress and decision-making. Emotion labels are tentative conversational cues, not diagnoses. Multiple interpretations may coexist. For mental-health topics, prioritize supportive language and appropriate safety escalation rather than pretending to be a clinician.

### D. Time and memory
Normalize dates and times with explicit timezone and locale. Distinguish:
- event time, deadline, duration, recurrence and reminder time;
- remembered past events, current state, plans and counterfactuals;
- user-stated facts versus model-generated inferences;
- conversation context versus durable memory.

Every durable memory item should have provenance, timestamp, confidence, sensitivity class, retention policy and a user correction/deletion path. Historical and future scenarios must be labeled as such.

### E. Culture, history and society
Use curated, sourced collections across languages and regions. Record source date, geography, author/institution, viewpoint, and known limitations. Represent contested historical interpretations as contested. Do not flatten cultures into a single stereotyped profile.

### F. Science, cosmology and speculative scenarios
Separate established scientific knowledge, active hypotheses, mathematical models, philosophical positions, fiction and spiritual traditions. Astrology and “astral” concepts may be explained as cultural or symbolic systems, not presented as scientifically validated predictive mechanisms.

### G. Multimodal communication
Create specialist adapters for text, speech, images, documents, video and structured signals. Preserve provenance and confidence at the extracted-field level. OCR and vision outputs are proposals; they must not automatically modify a user's calendar or records without review when ambiguity is material.

### H. Unknown and potentially non-human communication
Build a research sandbox that can analyze unfamiliar symbol systems and signals:
- repetition, periodicity, entropy and compression;
- mathematical and logical structures;
- spatial, visual, acoustic and temporal patterns;
- segmentation and candidate symbol boundaries;
- possible grammar, compositionality and reference;
- cross-modal correlations and controlled experiments.

Do not assume the source is intelligent, biological, extraterrestrial, or intentionally communicative. Compare null hypotheses (noise, natural phenomena, artifacts, known human systems) before extraordinary explanations. Record raw data, preprocessing, assumptions, competing hypotheses, confidence and reproducible analysis steps.

## 5. Target architecture

```text
Client (PWA / Telegram)
        |
Authenticated API gateway
        |
Conversation Orchestrator
  |       |        |        |
Intent  Context  Policy   Tool Router
  |       |        |        |
Language  Memory  Safety   Search / Calendar / OCR
  |       |        |        |
Model Gateway (provider-independent)
  |       |        |
LLM   Speech   Vision / OCR
        |
Knowledge & Retrieval Layer
  |       |        |
Curated  User     Research
Corpus   Memory   Sandbox
        |
Evaluation, Observability and Audit
```

### Components
- **Conversation orchestrator:** owns turn state, intent resolution, tool selection and response assembly.
- **Model gateway:** provider-neutral interface, timeouts, quotas, structured output validation, retries and fallbacks.
- **Context builder:** selects only relevant recent messages, user-approved memories and retrieved evidence.
- **Knowledge retrieval:** indexed, versioned documents with citations and source metadata.
- **Memory service:** consent-aware user memory, separate from general world knowledge.
- **Multimodal adapters:** speech-to-text, OCR, image understanding and future signal-analysis tools.
- **Policy engine:** privacy, age-appropriate handling, high-impact action confirmation and safety checks.
- **Evaluation service:** regression suites, adversarial tests, calibration and quality dashboards.
- **Research sandbox:** isolated from production user data and normal assistant actions.

## 6. MYDAY integration strategy

Do not replace the current Groq integration in one step. Introduce a server-side model gateway and migrate one capability at a time.

Suggested logical interfaces:
- `interpretMessage(input, context)`
- `analyzeConversationTurn(input, context)`
- `retrieveKnowledge(query, filters)`
- `transcribeAudio(asset)`
- `analyzeImage(asset, task)`
- `extractDocument(asset, schema)`
- `analyzeUnknownSignal(asset, analysisPlan)`
- `proposeProfileMutation(intent, profile)`

All model outputs that affect application state must pass schema validation, authorization checks, conflict-safe persistence and user confirmation where appropriate. Existing Supabase revision-based sync remains authoritative.

## 7. Data and training strategy

Do not scrape indiscriminately or collect private conversations by default. Build a documented corpus registry with:
- dataset name, version and owner;
- license and permitted uses;
- languages, regions, dates and modalities;
- demographic coverage and known representation gaps;
- privacy review and removal process;
- quality checks, provenance and contamination notes.

Use licensed public datasets, public-domain materials, commissioned expert content, synthetic examples clearly labeled as synthetic, and explicitly consented contributions. Split training, validation and test sets by source and time to reduce leakage. Keep personally identifiable and sensitive data out of training unless a separately reviewed lawful and consented process exists.

Prefer retrieval-augmented generation, specialist models, prompt/system design and evaluation before fine-tuning. Fine-tune only when a measured capability gap justifies it and rights permit it. Training a foundation model from scratch is a separate, expensive research program requiring substantial compute, data engineering and ML expertise.

## 8. Evaluation framework

Measure separately:
- intent classification and action precision/recall;
- entity, date, time and reference resolution;
- sarcasm, humor and pragmatic interpretation;
- multilingual and code-switching performance;
- factual accuracy and citation support;
- calibration and appropriate abstention;
- memory relevance, provenance and deletion correctness;
- OCR / speech transcription field accuracy;
- harmful stereotype and demographic disparity rates;
- prompt injection resistance and data exfiltration resistance;
- latency, availability and cost per successful task.

Use human-reviewed benchmark sets and regression tests. Report results by language and task, not only one aggregate score. Never describe a system as “fully trained” without a reproducible evaluation report.

## 9. Security and governance

- Secrets remain in Supabase/GitHub secret stores.
- Treat retrieved documents, uploaded files, web pages and tool outputs as untrusted data.
- Enforce per-user authorization server-side; never trust client-supplied user IDs.
- Add rate limits, quota accounting, abuse monitoring and bounded file sizes.
- Log operational metadata, not raw private conversations by default.
- Encrypt data in transit and at rest; define retention and backup deletion behavior.
- Keep research signal datasets separate from user profiles.
- Require explicit confirmation for destructive or external side effects.
- Maintain rollback and feature flags for each new capability.

## 10. Delivery phases and exit criteria

### Phase 0 — Baseline and requirements
Inventory current prompts, models, secrets, endpoints, data flows, quotas and costs. Establish a benchmark from representative anonymized or synthetic MYDAY scenarios. Exit: architecture map, risk register, baseline metrics.

### Phase 1 — Conversation understanding
Build deterministic intent and dialogue-state tests, robust context handling, ambiguity detection, and structured outputs. Exit: regression suite passes and no increase in accidental mutations.

### Phase 2 — Memory and time
Implement provenance-aware memory, time normalization, user controls, and timezone tests. Exit: users can inspect/correct/delete memory; date/time benchmark passes.

### Phase 3 — Knowledge and grounding
Add curated knowledge ingestion, retrieval, citations, freshness metadata and abstention. Exit: source-backed QA benchmark with measured citation precision.

### Phase 4 — Multimodal
Harden speech, image, OCR and document adapters with field-level confidence and preview/confirmation. Exit: modality-specific benchmark and safe failure behavior.

### Phase 5 — Human and cultural breadth
Expand multilingual, life-stage and cultural coverage through licensed corpora and expert review. Exit: balanced evaluation reports and documented gaps.

### Phase 6 — Unknown-signal research
Create an isolated analysis toolkit for signal classification and symbolic-structure discovery. Exit: reproducible benchmark on synthetic and known natural/human signals; explicit false-positive reporting.

### Phase 7 — Controlled deployment
Canary behind feature flags, monitor costs and quality, then obtain explicit release approval. No automatic production deployment.

## 11. Non-goals and honest limits

- No claim of consciousness, sentience or universal understanding.
- No claim to know actual extraterrestrial languages.
- No deterministic personality inference from age, culture or writing style.
- No unsupervised self-modification of production code, policy or user data.
- No training on private chats without explicit consent and governance.
- No promise of perfect factual accuracy.

## 12. First engineering backlog

1. Create a model-provider interface without changing current provider behavior.
2. Extract prompt templates and JSON schemas from the Telegram bot and document analyzer.
3. Add structured intent/evidence/confidence output tests.
4. Add dialogue-state regression cases for sarcasm, topic changes, corrections and ambiguous short replies.
5. Add a knowledge-source registry and retrieval prototype.
6. Design a consent-aware memory schema without migrating production data yet.
7. Add evaluation reports for Russian first, then English and multilingual cases.
8. Create a separate research package for unknown-signal analysis.
9. Add feature flags and cost/latency telemetry.
10. Review privacy, security and data licensing before any corpus ingestion or model training.
