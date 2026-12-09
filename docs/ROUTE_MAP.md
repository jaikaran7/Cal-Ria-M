# Route map

The workspace remains at `/` with hash navigation. Enabled modules and demo roles determine accessible destinations. The customer quote is an App Router page with separate chrome.

| Workspace | Entrypoints |
| --- | --- |
| Overview | `#dashboard` (industry-aware; Real Estate loads the property command centre) |
| CRM | `#leads`, `#leads/<id>`, `#deals`, `#contacts`, `#contacts/<contactId>`, `#companies` |
| Qualification | `#qualification`, `#qualification/qualified`, `#qualification/<leadId>` |
| Telecalling | `#telecalling`, `#telecalling/call-<leadId>`, `#telecalling/<callId>`, `#voice` |
| Quotations | `#quotes`, `#quotes/new`, `#quotes/new-<leadId>`, `#quotes/<id>` |
| Quotation queues | `#quotes/all`, `#quotes/drafts`, `#quotes/approvals`, `#quotes/approved`, `#quotes/sent`, `#quotes/accepted`, `#quotes/rejected`, `#quotes/revisions`, `#quotes/expired`, `#quotes/history` |
| Quotation configuration | `#quotes/templates`, `#quotes/price-books`; the legacy quotation destination resolves into the shared quotation workspace |
| Customer portal | `/quote/<token>`, with local browser availability, date expiry, and customer response |
| Operations | `#projects`, `#projects/<projectId>`, `#tasks`, `#tasks/new`, `#tasks/overdue`, `#tasks/<taskId>`, `#bookings`, `#payments`, `#catalog` |
| Calendar | `#calendar`, `#calendar/new`, `#calendar/new-<leadId>` |
| Communications | `#inbox`, `#owner-assistant` |
| AI Workspace | `#memory`, `#knowledge`, `#intelligence`, `#research`, `#agents`, `#automation` |
| Analytics | `#analytics`, `#marketing` |
| Settings | `#settings`, `#admin`, `#platform`, `#commercial`, `#security-controls` |

Authentication, business setup, command search and Copilot are contextual dialogs. Quotation, calling, and operations subviews share page-level navigation. Customer portal links require the workspace data in that browser.

The sidebar is the only module navigation. The Properties group owns real-estate destinations (`#estate/...`). Local controls switch views of the same record collection. The **Product demo** header action opens a presenter guide with 15 real-estate stops or an 8-stop universal product path. `/quote/<token>` and `/visit/<token>` use customer-facing layouts without internal navigation.

The Real Estate template adds the [property workspace](REAL_ESTATE_WORKSPACE.md) and a standalone customer visit route at `/visit/<token>`.
