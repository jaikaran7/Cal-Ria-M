# Real estate workspace

Choose **Habitat Collective → Hyderabad sales** in the workspace switcher, or apply the Real Estate template to another workspace. The real estate overview and contextual workspace appear only for this industry. The universal CRM, CRM import and intelligence screens, marketing, quotation approvals and document portal remain shared.

## Routes and workflow

| Entry | Purpose |
| --- | --- |
| `#dashboard` or `#estate` | Portfolio, workload, funnel indicators, visit activity, agent and source metrics |
| `#estate/intake` | Attributed lead inbox, duplicate checks, capture, consent, conversation and assignment history |
| `#estate/inventory` | Projects, units, table/grid, floor matrix, plot schematic, stock history, CSV preview/import/export |
| `#estate/match` | Qualification, weighted matches, shortages and differences, shortlists and sharing |
| `#estate/visits` and `/visit/<token>` | Visit calendar and browser-local customer booking, rescheduling and cancellation |
| `#quotes/cost-<leadId>:<unitId>` | Linked unit cost sheet using universal immutable revisions, approval and delivery |
| `#estate/reservations` | Accepted cost sheets, exclusive unit hold, mock payment, booked and closed statuses |
| `#estate/team` | Agent profiles, partners, commission percentages, routing and reassignment |
| `#estate/automation` | Property journey rules and history; links to the universal visual workflow studio |
| `#estate/integrations` | Provider mapping and local tests, all visibly disconnected |

Existing workspaces using the former default real estate stages migrate to the flagship pipeline. Customised stage lists and all non-real-estate workspaces are preserved.

## Backend and simulation boundaries

`src/real-estate/model.ts` defines incoming lead, webhook, inventory, matching, visit, rule evaluation and reservation shapes. The local adapter uses the tenant-scoped CRM store. Production needs webhook signature and event-id verification, distributed locks on unit and visit slot availability, authenticated customer tokens, scheduler and retry policies, attachment storage and pricing/tax validation. Pipeline and document data are locally persisted.

Property media fields accept reference URLs. Seed cards use illustrative stock photos, and venture grids are illustrative availability diagrams. Tower, block and floor are managed as unit attributes. Agent commission rates and partner/builder names are recorded, with full entity administration and payouts remaining open. Lead inbox CSV uses the shared CRM importer.

Acknowledgements, messages, call replay, reminders, connection tests and payment entries are simulations. Rule delay is represented in execution history, with no background scheduler or remote delivery. Map and document references may point to external URLs. The customer visit and quote links work in the browser that holds the demo records, and provide no production access protection.


## Illustrative photography

The sample projects and locations are fictional records. The photographs illustrate property categories. [Apartment by Brett Sayles](https://www.pexels.com/photo/exterior-of-modern-white-residential-condominium-5033768/) · [Landscape by Denis Zhyravlev](https://www.pexels.com/photo/aerial-view-of-plowed-fields-by-the-road-18918691/) · [Villa by Gustavo Galeano Maz](https://www.pexels.com/photo/exterior-of-a-modern-villa-13752348/) · [Pexels licence](https://www.pexels.com/license/)
