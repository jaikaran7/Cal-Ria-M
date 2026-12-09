# AI integration handover

Provider-neutral contracts live in `src/business/contracts.ts`. The UI has no production provider, credentials, media ingest or external delivery.

- **Quotation requirements** accept tenant scope, input mode, confirmed requirements and a structured draft. Return item descriptions, open questions and uncertainty. Leave rates and tax fields unset unless a separately approved price source supplies them. The calculation service owns totals.
- **Voice notes** need explicit microphone permission, secure audio upload, supported-language detection, timed transcript, confidence and an editable review state. The UI currently simulates capture and can play a user-provided local file.
- **Image and sample extraction** need expiring file access, job status, page preview and source anchors. Distinguish layout fields from historical prices. Use pending price records for suggestions until an authorised reviewer confirms terms.
- **Telecalling** needs a consent and scheduling gate, retry policy, handover events, authenticated recording references and timestamped transcripts. Keep administrative healthcare and finance interactions separate from professional decisions.
- **Knowledge and Copilot** must return record IDs, source excerpts the user can access, and proposed action payloads. Validate expected versions and role before applying an approved action. Confine retrieval to the tenant.
- **Advanced detection** needs explicit inputs for margin, payment and service rules, supporting evidence, confidence and optional owner approval. UI demos are deterministic and do not imply deployed detection.
