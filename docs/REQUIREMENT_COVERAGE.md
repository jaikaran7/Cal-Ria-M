# Revised specification coverage

## Baseline audit at c75182f

Inspected the shell route registry, all 24 route renders from the prior review, design tokens, feature components, fixtures, Zustand persistence, and the existing Playwright cases.

| Area | Baseline | Finding |
| --- | --- | --- |
| Shell and visual system | Needs redesign | Shared Syntrix tokens work. The rail exposes individual modules and a long expanded list. New pillars need contextual grouping. |
| Dashboard | Needs redesign | The dashboard links sales and campaign fixtures. Quotation approvals, calling and work queues need shared operational sources. |
| CRM, tasks and appointments | Existing | Lead table, board, record detail, CSV, saved views, tasks, calendar and contacts work. Deal and lead stages share the same record. |
| Lead intelligence | Existing | Verification, fraud, intent and duplicate review work independently. Qualification questionnaire and disposition are missing. |
| Telecalling | Incomplete | Voice configuration and transcript simulation exist. Consent, campaigns, call queue and qualification links are missing. |
| Quotations | Incomplete | Operational list and line-item calculation exist. Multimodal intake, versions, price books, templates, approvals, portal and handover are missing. |
| Operations | Incomplete | Tasks, bookings and payments work. Projects, deadlines and handover are missing. |
| Communications and automation | Existing | Customer inbox, Copilot, research, knowledge and workflow simulator work. Owner messaging and approved-business context are missing. |
| Industry setup | Incomplete | Existing templates change navigation, pipeline and lead fields. New industry packs, sub-industries and qualification config are missing. |
| Commercial and security | Incomplete | Demo workspace and platform panels exist. Usage billing, retention and secure delivery contracts need extension. |
| Component reuse | Needs redesign | Operational, studio and settings surfaces use shared tokens but duplicate form chrome. New product pages should compose existing primitives. |
| Responsive layout | Needs redesign | Prior route sweep passed viewport boundaries. New document editor and contextual rail require dedicated mobile layouts. |

## Expansion delivery

| Requirement group | Status | Coverage and remaining work |
| --- | --- | --- |
| Contextual rail and command centre | Existing, redesigned | Grouped rail, contextual destinations, global quote/lead search, live workload, call summary, approvals, conversion, appointments and reminders. Some links open a broader work queue than the selected date cohort. |
| CRM | Existing, extended | Keep table, list, board, filters, bulk actions, details and legacy records. Lead detail links qualifications, calls, quotes and appointments. Independent deal entities, structured referrals and extra lead-table columns remain incomplete. |
| Qualification | Existing, expanded | Status queues, required questions, sub-industry context, evidence, follow-up recommendations and callback tasks. Detailed classifier review and fully versioned questionnaires are incomplete. |
| Telecalling | Existing, expanded | Consent-gated simulation, campaign review, queue, multilingual transcripts, history and callbacks. Campaign execution is per-call. Real recordings, retries, handover execution and background scheduling are missing by design. |
| Quotation intake and editor | Existing, expanded | Four paths, shared editor, review gates, manual prices, approved price catalogue, deterministic discounts and tax, alternatives, advances and milestone text. Audio recording and extraction are simulated. Structured instalments and price-book version collections are incomplete. |
| Quote configuration, versions and approval | Existing, expanded | Gallery, local logo, layout extraction preview, owner template approval, price review/import, immutable quotation snapshots, side-by-side revisions and approval audit. Document field extraction uses a fixture; historical prices require separate CSV import. Saved views are single presets, bulk action covers export. |
| Customer portal and operations | Existing, expanded | Local separate portal with view/response/expiry, scope and package choices, handover, projects, team tasks and payment reminders. Contact panel does not send messages. Acceptance is a demo response, and project proofs, renewals and escalation workflows remain incomplete. |
| Communications and business memory | Existing, extended | Preserve existing inbox and Copilot. Owner verification, task previews and audit, approved-source directory and existing knowledge search. Owner conversation repertoire and granular knowledge permissions/version history are incomplete. |
| Industries and onboarding | Existing, expanded | Ten requested packs alongside previous templates. Sub-industry questions, editor scope, handover terminology, selectable onboarding modules, sample intake and review. Sub-industry-specific nav and pricing policy, onboarding resume, and exhaustive industry-specific templates are incomplete. |
| Commercial, platform and security | Incomplete | Configurable illustrative plans, 60-day trial value, fees, discount, referral, usage meter, policy drafts and workspace reset. Existing platform super admin is preserved. Tenant profitability, billing history and platform-level trial/discount lifecycle remain open. |
| Advanced intelligence | Incomplete | Existing verification, enrichment, research, knowledge, agents and automation continue. Revenue leakage, professional automated decisions and production integrations were outside the delivered simulations. |

## Real Estate addendum

| Requirement group | Status | Coverage |
| --- | --- | --- |
| Industry shell, dashboard and pipeline | Existing, expanded | Real estate navigation and metrics, new default stages with migration for the original defaults, lead ageing, shared pipeline configuration and stage activity. |
| Inventory and projects | Existing, expanded | Property types, project data, units, stock history, prices, CSV, floor and plot views. Media are URLs and illustrative files. Builder and tower/block/floor are attributes, not standalone entity registries. |
| Intake, qualification and messaging | Existing, expanded | Source attribution, configurable lead fields, phone/email deduplication, consent, agent assignment, simulated response trace and qualification. Third-party source types are local fixtures. |
| Matching and visits | Implemented in prototype | Configurable weighted reasons, shortlist and comparison, available-only recommendation, mobile slot selection, reminders, feedback and follow-up. |
| Cost sheets and reservations | Implemented in prototype | Shared financial editor and version approval, accepted customer document, reservation lock within the local store, booking, payments and close state. |
| Agents and integrations | Existing, expanded | Agent routing profiles and commission rates, local connector mapping history, response templates and execution views. Separate partner settlements and remote sync are incomplete. |
| Scheduled operations | Incomplete | Delay, hours, consent and stop settings are represented and can be exercised locally. Durable execution, webhook idempotency and cross-device inventory concurrency need backend services. |
