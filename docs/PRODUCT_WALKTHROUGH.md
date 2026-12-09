# Cal-Ria-M product walkthrough

Cal-Ria-M gives a business one place to receive enquiries, work with customers, prepare offers and organise delivery. The same CRM foundation supports multiple industries. An organisation turns on the workspace modules that fit its work. Real estate is the flagship demonstration, using fictional Hyderabad customers and projects.

## Start here

1. Open the [application](http://127.0.0.1:3016) while the local preview server is running.
2. Select **Habitat Collective → Hyderabad sales** from the workspace switcher.
3. Choose **Product demo** in the top bar. The guide has a 15-stop property journey and a shorter universal path.
4. Use **Reset demo data** in the guide before a fresh real-estate presentation. It requires Owner, Admin or Super Admin role and restores that workspace’s fictional records.

The UI uses the Syntrix reference as inspiration, with a quieter warm-neutral shell, labeled primary sidebar and purpose-built views. The sidebar is the primary navigation. Real-estate tabs are local links among closely related workspace views.

## Screenshots

- [Overview before and after](screenshots/refinement/real-estate-overview-before.png) · [redesigned overview](screenshots/refinement/real-estate-overview-after.png)
- [Mobile overview](screenshots/refinement/real-estate-overview-mobile.png) · [guided demo](screenshots/refinement/product-walkthrough.png)
- [Property matching](screenshots/real-estate/matching.png) · [inventory floor matrix](screenshots/refinement/inventory-floor-matrix.png) · [cost sheet editor](screenshots/refinement/property-cost-sheet.png)

## How the shared records fit together

The CRM lead/contact is the customer record. Real-estate source metadata and qualification answers attach to that lead. Matching reads those answers and the shared unit inventory. Visits reference the lead, selected unit and agent. A property cost sheet references the same customer and unit. Acceptance creates a reservation against the accepted version, and the reservation changes the original unit’s availability.

```mermaid
flowchart LR
  A[Ad or enquiry] --> B[Shared CRM lead]
  B --> C[Assignment and response]
  C --> D[Qualification]
  D --> E[Available property matches]
  E --> F[Site visit]
  F --> G[Cost sheet]
  G --> H[Owner approval]
  H --> I[Customer response]
  I --> J[Unit reservation]
  J --> K[Booking and payment record]
  K --> L[Closed deal and updated stock]
```

## Real-estate workspace

| Module and route | What it does and who uses it | Steps and connected records | Prototype / integration boundary |
| --- | --- | --- | --- |
| **Overview** `/#dashboard` | Manager’s daily command centre. | Scan new leads, qualified records, visits, bookings, sales value and attention queue. Use date range, review project availability, source mix, agent workload and rule activity. Each item links to its underlying lead, task, visit, inventory, marketing or reservation view. | Demo measures derive from local leads, visits, units, marketing examples and tasks. Figures are not a live feed. |
| **Lead inbox** `/#estate/intake` | Sales desk for advertising, portal, website, WhatsApp, sheet, CSV and manual enquiry examples. | Review source and campaign context, search and filter, inspect duplicate/consent status, assign or open the customer, call or qualify. New records use duplicate detection before capture. | Source channels and acknowledgement are simulated. Meta, Google, portals, Sheets, WhatsApp and webhooks are disconnected. |
| **Qualification and matching** `/#estate/match~<leadId>` | Agent confirms the customer’s requirements and finds suitable available units. | Capture buy/rent, property type, locality, budget, BHK, area, facing, amenities, possession, timeline, finance, visit availability and intent. Save answers, inspect score reasons and differences, shortlist and compare available properties, preview sharing, schedule a visit or start a cost sheet. | Qualification and matching are local, explainable calculations. No AI provider is called. Unavailable inventory is filtered from recommendations. |
| **Property projects and inventory** `/#estate/inventory` | Sales and inventory staff manage apartment, villa and venture stock. | Select a project, review project information and media, search units, use grid/table and floor/plot layouts, edit details or availability, inspect status history, use CSV preview/import/export. Project owns its location; units refer to the project. | Photos are illustrative. Maps and media URLs are links. Venture plots are a schematic. No external property feed exists. |
| **Site visits** `/#estate/visits` and `/visit/<token>` | Agents schedule, confirm and complete customer visits. Customers use the standalone booking page. | Select the existing customer, property, available agent and time slots. Share the local booking view, confirm or change a slot, record feedback, mark complete/no-show, and create a follow-up or cost sheet. | Links and reminder delivery are browser-local simulations. Calendar/Maps integrations are disconnected. |
| **Cost sheets and quotations** `/#quotes` | Sales and owners prepare property pricing and approve a customer document. | From a matching unit or completed visit, create a cost sheet. Customer, unit and reviewed base price are carried forward. Add charges, taxes, discounts, advances and terms; inspect live total and print preview; create a version; request approval. | Calculations run deterministically in the browser. The server must revalidate prices and taxes. Document delivery and the quote portal are simulated. |
| **Approval and customer portal** `/#quotes/approvals`, `/#quotes/accepted`, `/quote/<token>` | Owner reviews commercial terms; customer reviews and responds. | Compare versions, review missing fields and warnings, approve/request changes, preview delivery, accept/reject/request revision in the customer view. Acceptance becomes the reservation entry point. | Approval history and portal tokens are demo state, not real security or delivery. |
| **Reservations and bookings** `/#estate/reservations` | Sales and operations track a held unit, expiry, booking, mock payments and closure. | Start from an accepted property cost sheet, hold the referenced unit, enter mock payment, confirm booking and close the deal. Inventory status and the linked customer stage update. | Local duplicate-hold prevention works in one browser store. No payment is collected and multi-device locking requires the backend. |
| **Agents** `/#estate/team` | Manager routes leads and reviews capacity. | Configure manual, round-robin, workload, project, location or language routing; inspect availability and capacity; assign/reassign a lead and review history. | Local agent fixtures; no HR or external dialler connection. Commission examples are not a settlement ledger. |
| **Automation** `/#estate/automation` | Manager configures acknowledgement and follow-up rules. | Select a journey rule, review trigger/condition/delay/action, edit template/language/hours/attempts/consent/handover, test on a customer, review run/skip trace, pause or enable. | Rule simulation is user-invoked. There is no background scheduler or message sending. |
| **Integrations** `/#estate/integrations` | Admin prepares provider mappings. | Select provider, set sync direction, map fields, save and run a local schema test; inspect history and retry errors. | Every connector remains Disconnected. A passing local mapping test does not connect the provider. |

## Universal workspaces

| Module and route | What it does | Typical use | Prototype boundary |
| --- | --- | --- | --- |
| **Overview** `/#dashboard` | Daily business command centre for non-real-estate workspaces. | Review leads, opportunities, quotes, approvals, tasks, appointments and team workload; filter date and owner. | Counts are derived from browser records and seeded examples. |
| **CRM** `/#leads`, `/#leads/<id>`, `/#deals`, `/#contacts`, `/#companies` | Shared record foundation for sales and service teams. | Search/filter leads, use saved views/table/board, add/edit/assign, review timeline and connect tasks, calls, quotes and customer history. | Lead stages represent the current shared lead/opportunity lifecycle. Independent deal entities remain future work. |
| **Qualification** `/#qualification` | Helps a team capture requirements consistently. | Review queue, complete industry questions, inspect missing answers/evidence, set a manual result and schedule next contact. | Any AI summaries/scores are simulated and must not be treated as professional decisions. |
| **Telecalling** `/#telecalling`, `/#voice` | Configure simulated campaigns and review call outcomes. | Choose a lead, confirm consent, preview the script, run a simulated call, inspect transcript, disposition and callback. | No call is placed and no real recording is created. |
| **Quotations** `/#quotes`, `/#quotes/templates`, `/#quotes/price-books`, `/#quotes/approvals` | Prepare, revise, approve and preview a document. | Select a customer; use text, voice, image or manual intake; edit line items from the catalogue; preview, request approval and simulate delivery/customer response. | Input extraction and assistant-generated content are fixtures. Totals are deterministic. No actual PDF transmission or payment occurs. |
| **Operations** `/#projects`, `/#tasks`, `/#calendar`, `/#bookings`, `/#payments`, `/#catalog` | Organises delivery tasks after a customer commitment. | Review handover, assign project/tasks, set reminders, manage appointments and record mock payment reminders. | Not accounting, payroll or a full ERP. Financial events are illustrative. |
| **Communications** `/#inbox`, `/#owner-assistant` | Customer inbox and owner’s conversational business assistant. | Review channel thread, assign, add internal note, draft reply, create follow-up; or preview an owner request and confirm its simulated task action. | No email/SMS/WhatsApp message is sent. Owner assistant is intentionally separate from customer support inbox. |
| **AI Workspace** `/#intelligence`, `/#research`, `/#agents`, `/#automation`, `/#knowledge`, `/#memory` | Advanced intelligence and configuration tools. | Review duplicate/contact verification, research extraction, agent permissions, workflow simulation and approved business sources. | Research, AI, web extraction and indexing are mocked. No production model or scraper is connected. |
| **Analytics** `/#analytics`, `/#marketing` | Reports lead, campaign and team activity. | Filter period, review conversion/source cost, compare campaign results and export local examples. | Analytics are based on available mock records, not ad platform attribution. |
| **Settings and administration** `/#settings`, `/#admin`, `/#commercial`, `/#security-controls`, `/#platform` | Configures industry, fields, modules, roles, integrations, demo plan and platform tenant examples. | Change workspace template, inspect organisation/member/permission settings, review illustrative subscription and usage, or use role switcher for demonstrations. | Client-side role checks are not security. Plans, billing and entitlements are not purchasable or enforced. |

## Other industry workspaces

Choose a workspace using the top-bar switcher. The shared template registry changes terminology, lead fields, stages, modules and sample records. Education has admissions, counselling and fee follow-up context. Interiors uses client requirements, measurement, proposals and project delivery. Healthcare supports administrative appointments only. Events focuses on event requirements, packages and dates. Creative services supports client briefs and production. Finance, security installation, automobile, retail, travel, recruitment, professional services and custom workspaces use the same configurable architecture. Industry depth varies; Real Estate is the most complete linked demonstration.

## Onboarding and subscription

The profile menu opens the mocked sign-in and onboarding setup. Create a workspace, choose its industry, configure business details and modules, then review its fields and pipeline. Workspace settings let an owner adjust supported configuration and preview relevant forms. Subscription and usage are under `/#commercial`; plan names and prices are illustrative and configurable, with no real checkout.

## Screenshots

- [Real-estate overview before redesign](screenshots/real-estate/estate-overview.png)
- [Real-estate workspace route review](screenshots/real-estate/workspace-desktop.jpg)
- [Property matching](screenshots/real-estate/matching.png)
- [Inventory availability](screenshots/real-estate/inventory-matrix.png)
- [Site visit customer page](screenshots/real-estate/customer-visit.png)
- [Property cost sheet](screenshots/real-estate/cost-sheet.png)
- [Quotation editor](screenshots/business/quote-editor-desktop.png)
- [Owner approval](screenshots/business/owner-approval-desktop.png)
- [Operations handover](screenshots/business/operations-desktop.png)

Updated overview and shell screenshots are added to this directory after the final visual QA pass.

## Team handover

See [frontend contracts](FRONTEND_API_CONTRACTS.md), [AI contracts](AI_INTEGRATION_CONTRACTS.md), [real-estate workspace notes](REAL_ESTATE_WORKSPACE.md) and [QA report](QA_REPORT.md). Production needs authenticated tenant-scoped APIs, server-side permission enforcement, scheduler/queue, provider webhooks, durable audit trails, secured customer links, attachment storage, authoritative price/tax validation and atomic inventory/visit-slot locks. AI services can plug into the typed mock adapters without changing UI ownership or pricing calculations.
