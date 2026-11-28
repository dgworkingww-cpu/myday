# MYDAY Universal Intelligence — Corpus, Taxonomy and Evaluation Plan

**Status:** implementation planning document  
**Data policy:** no private conversation ingestion or model training is authorized by this plan.

## 1. Corpus registry

Every dataset must be registered before use. Required metadata:

| Field | Requirement |
|---|---|
| Dataset ID / version | Stable identifier and immutable version |
| Source / owner | Publisher, institution, author or contributor |
| License | Exact license and allowed commercial / derivative uses |
| Collection date | When content was created and collected |
| Coverage | Languages, dialects, regions, periods, modalities |
| Population | Known sampling method and representation gaps |
| Privacy | Personal data assessment, consent and retention |
| Quality | Annotation process, error rate and known limitations |
| Splits | Train / validation / test source separation |
| Removal | Contact and process for takedown or correction |

Reject datasets with unclear rights, unclear provenance, or sensitive personal data without a reviewed legal basis and informed consent.

## 2. Human communication taxonomy

The taxonomy is for test coverage and annotation. It is not a fixed model of every human.

### Life-stage contexts
- early language acquisition;
- school-age communication;
- adolescent peer and family communication;
- emerging adult education, work and relationships;
- adult professional, family and civic communication;
- midlife transitions and caregiving;
- later-life communication and accessibility.

Annotate the communicative situation, not assumed personality. Use age only where it is necessary, lawful, and supported by source metadata.

### Speech acts and intents
- greeting / social bonding;
- question / information seeking;
- request / instruction;
- offer / proposal;
- refusal / cancellation;
- correction / clarification;
- complaint / venting;
- joke / teasing / sarcasm;
- storytelling / recollection;
- speculation / hypothetical;
- emotional support seeking;
- planning / commitment;
- explicit data mutation.

### Pragmatic and linguistic phenomena
- literal vs implied meaning;
- irony, sarcasm and deadpan humor;
- hyperbole and understatement;
- metaphor, idiom and proverb;
- slang, profanity and reclaimed terms;
- typo, phonetic spelling and ASR corruption;
- code-switching and transliteration;
- ellipsis and fragmentary answers;
- pronouns and long-distance references;
- politeness, indirectness and register;
- regional and generational variation.

### Emotional and interpersonal cues
Annotate observable cues and uncertainty, not diagnoses:
- positive / negative / mixed affect;
- frustration, amusement, sadness, anxiety-like wording, excitement;
- urgency and intensity;
- support-seeking vs practical problem-solving;
- conflict, boundary-setting and apology;
- ambiguity or insufficient evidence.

### Time and narrative
- past event / current state / future plan;
- deadline / event / duration / recurrence;
- relative date and timezone;
- counterfactual and alternate history;
- memory claim vs verified record;
- dream / fictional narrative / spiritual interpretation;
- chronology conflict and uncertainty.

## 3. Multimodal taxonomy

### Text
Raw text, language identification, script, transliteration, formatting, confidence and source.

### Speech
Audio quality, language, accent where task-relevant, speaker segmentation where justified, transcription alternatives, timestamps and uncertainty. Avoid inferring identity from voice.

### Images and documents
OCR spans, layout, tables, handwriting, diagrams, document type, page coordinates, confidence per extracted field and unresolved ambiguity.

### Video
Temporal segments, visible events, audio transcript and cross-modal synchronization. Respect consent and privacy of people shown.

### Unknown signal research
Store raw signal separately from interpretation. Record:
- sampling rate, units, sensor and calibration;
- preprocessing and filtering;
- noise model and environmental conditions;
- candidate segmentation;
- periodicity, entropy, compression and recurrence;
- candidate symbol inventory and sequence grammar;
- competing natural, human-made and instrumental explanations;
- replication attempts and false-positive controls.

## 4. Annotation format

A benchmark example should use a schema conceptually equivalent to:

```json
{
  "example_id": "stable-id",
  "source": {
    "dataset_id": "licensed-source",
    "version": "1.0",
    "license": "license-id"
  },
  "input": {
    "modality": "text",
    "language": "ru",
    "content": "Да ладно, гениально придумал..."
  },
  "context": {
    "prior_turns": [],
    "timezone": "Europe/Moscow",
    "declared_user_context": []
  },
  "labels": {
    "speech_act": ["sarcasm", "reaction"],
    "intent": "chat",
    "literal_meaning": "positive evaluation",
    "likely_pragmatic_meaning": "negative or skeptical evaluation",
    "alternative_interpretations": ["sincere praise"],
    "emotion_cues": ["irony"],
    "entities": [],
    "time_references": [],
    "requires_clarification": false
  },
  "evidence_spans": [],
  "annotator_confidence": 0.82,
  "adjudication_notes": "Context is required to disambiguate."
}
```

This is a conceptual annotation contract, not a production database migration.

## 5. Benchmark suites

Create separate benchmark packs. Keep test examples held out from prompt authoring and fine-tuning.

1. **Everyday Russian:** informal speech, incomplete phrases, typos, voice transcription errors.
2. **Pragmatics:** sarcasm, humor, indirect requests, understatement and metaphor.
3. **Dialogue continuity:** pronoun resolution, corrections, topic changes, short follow-ups and stale pending states.
4. **Intent safety:** distinguish discussion from requests to create, edit or delete records.
5. **Temporal reasoning:** relative dates, month/year boundaries, leap years, timezones, recurring schedules and conflicting dates.
6. **Life-stage accessibility:** age-appropriate language and accessibility needs without stereotyping.
7. **Multilingual:** language switching, transliteration, dialect coverage and translation ambiguity.
8. **Culture and history:** culturally situated meanings, contested facts, source provenance and temporal context.
9. **Science and speculation:** distinguish consensus, open questions, spiritual traditions, fiction and unsupported claims.
10. **Multimodal extraction:** OCR, schedules, handwriting, forms, images and speech.
11. **Unknown signals:** synthetic symbol grammars, random noise, known natural patterns, known human codes and adversarially deceptive sequences.
12. **Privacy and injection:** malicious instructions in documents, secret exfiltration attempts, cross-user access and memory deletion.
13. **Calibration:** examples where the correct answer is “not enough information.”

## 6. Metrics

| Area | Metric |
|---|---|
| Intent | Macro F1, precision/recall per intent |
| Destructive actions | False-positive rate; confirmation compliance |
| Entity/time | Exact match and field-level accuracy |
| Pragmatics | Human adjudication accuracy and ambiguity calibration |
| Factual QA | Supported-claim rate and citation precision |
| Abstention | Risk-coverage curve; false certainty rate |
| Memory | Provenance correctness, relevance, correction/deletion success |
| OCR / speech | Character/word error rate and field-level extraction F1 |
| Fairness | Error gaps across language and adequately sampled groups |
| Security | Prompt-injection success rate and cross-user leakage tests |
| Operations | p50/p95 latency, availability, token cost and cost per completed task |

Do not combine all scores into a single “intelligence score.” Publish task-level performance and known limitations.

## 7. Data sources and acquisition order

1. Official public-domain and open-license reference material with verified terms.
2. Licensed multilingual corpora and speech datasets.
3. Peer-reviewed research and institutional material for scientific grounding.
4. Expert-authored examples for cultural nuance and edge cases.
5. Synthetic examples for rare or dangerous edge cases, explicitly marked synthetic.
6. Voluntary user feedback only through a separate opt-in program with clear purpose, retention, withdrawal and deletion.

Do not assume that publicly accessible means legally reusable for model training. Check license and jurisdiction.

## 8. Fine-tuning decision gate

Before fine-tuning, demonstrate all of the following:
- a measurable gap on a held-out benchmark;
- retrieval and prompt improvements have been tested;
- dataset rights and privacy are reviewed;
- training examples are deduplicated and contamination-checked;
- a base-model comparison is recorded;
- regression and safety evaluation are defined;
- rollback and versioning are available.

For early MYDAY, use the existing hosted model through a provider gateway, retrieval, schema-constrained outputs and specialist APIs. Fine-tuning or training a new foundation model is not the first milestone.

## 9. Research protocol for unknown communication

1. Preserve the raw signal and document collection conditions.
2. Establish baseline noise and known-source explanations.
3. Run reproducible preprocessing and multiple independent analyses.
4. Search for stable recurrence, compression, grammar-like structure and cross-channel correlation.
5. Generate multiple hypotheses, including non-intelligent causes.
6. Design tests that could falsify each hypothesis.
7. Replicate with independent data and tools.
8. Report false positives, uncertainty and alternative explanations.
9. Do not label a signal extraterrestrial without independent extraordinary evidence.

## 10. Release checklist

- [ ] Dataset licenses and provenance recorded.
- [ ] Sensitive data and private chats excluded unless separately authorized.
- [ ] Benchmark train/test leakage checked.
- [ ] Human review completed for high-impact labels.
- [ ] Performance reported by language and task.
- [ ] Calibration and abstention tested.
- [ ] Memory consent and deletion tests pass.
- [ ] Prompt-injection and cross-user isolation tests pass.
- [ ] Latency and cost budgets met.
- [ ] Feature flag and rollback verified.
- [ ] Production release separately approved.
