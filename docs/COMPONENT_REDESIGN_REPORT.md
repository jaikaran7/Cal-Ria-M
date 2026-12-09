# Cal-Ria-M component-first redesign

[Local production preview](http://127.0.0.1:3011) · [Route and component checklist](BOARDUI_COMPONENT_AUDIT.md) · [Route map](ROUTE_MAP.md)

Recovery branch `checkpoint/component-first-redesign-start-2026-12-10` points to `59ef288d081fd665f947b27d5b1b877a61365051`. It contains the baseline with the earlier BoardUI migration. The earlier recovery branch remains available.

## Navigation

Overview and Inbox are direct destinations. Sales holds leads, pipeline, qualification, quotations, contacts and companies. Operations holds delivery, catalogue, booking and payments. Activities covers tasks, calendar and calling. Automation includes workflows, voice and agents. Reports covers analytics, marketing and lead intelligence. Knowledge & AI holds the evidence and research tools. Settings owns workspace, organisation, platform and account administration.

Real estate adds Properties for intake, projects and inventory, matching, visits, reservations and agents. Property automation and integrations appear in Automation. The selected route opens its group, and a user can pin a group open or collapse the entire sidebar. The BoardUI Command Palette searches the current workspace and opens a result directly, including a specific contact, task, property unit or quotation.

## Product workflows

- **Lead to opportunity.** Search for the customer, review the stage and assigned owner, qualify against the industry fields, then record a follow-up in the dossier. Activity, notes, communications, documents and related records have separate views. Stage changes and follow-ups keep the existing local audit history and task records.
- **Property enquiry to sale.** Capture an enquiry in Properties or open an existing customer. Follow qualification, matching and shortlist, offer visit slots, record attendance, negotiate, create a cost sheet, route through approval, reserve the unit, then book and close. Search opens a project or unit directly. The visit form uses the same customer and inventory IDs, and payment and stock transitions still run through the existing estate service.
- **Quotation to delivery.** Open a linked customer from Sales, start a draft, confirm the terms and obtain approval. Generate a local customer link, record the decision and hand off an accepted proposal to Operations. The common editor, calculation and versioning contracts still control the documents.
- **Activities and support.** Use the work queue or command search to open a task, appointment or customer. The Inbox retains locally simulated threads. Copilot and the owner assistant show source evidence and require approval before creating workspace items. Calling, voice and connectors remain simulated.

## Evidence

| View | Before | After |
| --- | --- | --- |
| Overview | [Baseline](screenshots/boardui/overview.png) | [Sales review and work queue](screenshots/component-redesign/after/overview.png) |
| Lead details | [Baseline](screenshots/component-redesign/before/customer-dossier.png) | [Customer dossier](screenshots/component-redesign/after/customer-dossier.png) |
| Property portfolio | [Baseline](screenshots/boardui/property-inventory.png) | [Projects and inventory](screenshots/component-redesign/after/property-inventory.png) |
| Quotations | [Baseline](screenshots/boardui/quotation-studio.png) | [Queues and quotation views](screenshots/component-redesign/after/quotations.png) |

## Known limits and integration boundaries

The route checklist distinguishes pages with new composition from pages retaining their specialist UI. Portals still depend on local browser state. The inventory matrix, drag-and-drop pipeline, public document layouts and automation canvas retain their CRM-specific implementations. The demo keeps files as references and messages stay local. Pro templates and chart blocks require a separate license.

Commercial deployment still needs the scoped API, persistence, authentication and permissions enforcement from the [API contracts](API_CONTRACTS.md). Production AI needs the evidence, structured output, consent and human-approval integrations in the [AI contracts](AI_INTEGRATION_CONTRACTS.md). Customer links need server-side tokens and storage, and outbound connectors need delivery, retry and audit support.


## Verification

- The production build, TypeScript and ESLint passed.
- All 21 Playwright tests passed, including the enquiry-to-sold flow, quotation handover, workspace isolation, command search, and route checks at 1440, 1100, 820 and 390 pixels.
- The browser review exposed horizontal overflow in the mobile quotation queue. The view now contains its scrolling controls within the page, and the mobile route suite verified the fix.
- The Chrome walkthrough checked 34 desktop areas, the real estate inventory and visit views, and 33 dark-mode checks across laptop, tablet and mobile. [Dark mobile overview](screenshots/component-redesign/after/mobile-dark-overview.png) · [Site visits](screenshots/component-redesign/after/site-visits.png) · [Command Palette](screenshots/component-redesign/after/command-palette.png)
