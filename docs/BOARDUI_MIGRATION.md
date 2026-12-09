# Cal-Ria-M BoardUI migration

The local preview is available at [http://127.0.0.1:3010](http://127.0.0.1:3010).

The recovery branch `checkpoint/boardui-migration-start-2026-12-10` points to `2b7e2245cc0e7556c60b73fc2d287b04c9e4873a`, the starting commit. The migration is in the local working tree.

## Registry and compatibility

| MCP tool | Session result |
| --- | --- |
| `get_started` | Returned setup and integration guidance |
| `list_components` | Returned the free and Pro catalogue |
| `get_theme` | Returned the semantic theme and typography guidance |
| `get_usage_examples` | Returned working patterns for the shell, stat cards, charts, tables, forms and overlays |
| `license_status` | Reported no active Pro license |

The migration uses the existing React 19.2.8 and Next.js 15.5.29 versions and upgrades the CSS compiler to Tailwind 4.3.5 with the Tailwind PostCSS plugin. The app loads BoardUI's theme and typography at its root. The existing local Manrope font is used throughout, with the BoardUI type scale. Tailwind's theme and utilities are loaded without preflight so native element behavior remains governed by the app's base stylesheet.

## UI changes

| Area | Implementation |
| --- | --- |
| Shared navigation | Restyled the existing permission-aware sidebar and header with BoardUI tokens and action buttons. Workspace switching, compact mode, mobile navigation, custom labels and hash routes use the existing CRM state. |
| Dashboards | Free Stat Cards, grouped bar and area chart cards display the app's filtered data. Leads compare new and qualified records. The value view compares equal-length periods in INR. Real estate compares enquiries and site visits. |
| Tables and forms | The shared theme drives table, panel, field and control styles across industries. The dashboard team table uses the BoardUI table primitive. Lead entry and inventory search use BoardUI inputs. Existing interactive tables retain native markup and their TanStack sorting, selection and export logic. |
| Property inventory | Uses the shared tab controls, status chips, portfolio cards and a BoardUI drawer for unit details, with the existing project photos, layouts, availability and pricing history. |
| Qualification and pipeline | Qualification uses shared actions, form and table styling. The existing pipeline and lead list use the same theme with their existing drag-and-drop and filtering behavior. |
| Quotation studio and assistant | Quotation workflows use shared tabs, actions and dialogs. Copilot opens in a BoardUI drawer with the existing CRM simulation, conversation history and approval flow. Quotation document layouts and client-facing print styling use their document settings. |

BoardUI application blocks that carry their own navigation, sample datasets or AI backends were used as references where the CRM already owns the behavior. Free registry sources included in the project are the components and transitive dependencies the app uses. Existing specialist controls such as the calendar, workflow canvas and native selects inherit the shared theme.

## Visual verification

- [Overview and KPI cards](screenshots/boardui/overview.png) · [INR record value chart](screenshots/boardui/pipeline-value.png)
- [Lead table](screenshots/boardui/leads.png) · [Lead form](screenshots/boardui/lead-form.png) · [Qualification](screenshots/boardui/qualification.png) · [Pipeline](screenshots/boardui/pipeline.png)
- [Real estate overview](screenshots/boardui/real-estate-overview.png) · [Inventory](screenshots/boardui/property-inventory.png) · [Inventory in dark mode](screenshots/boardui/property-inventory-dark.png) · [Unit drawer](screenshots/boardui/property-unit-drawer.png)
- [Quotations](screenshots/boardui/quotation-studio.png) · [Quotation editor](screenshots/boardui/quotation-editor.png) · [Copilot](screenshots/boardui/copilot.png) · [Mobile real estate](screenshots/boardui/real-estate-mobile.png) · [Mobile Copilot](screenshots/boardui/copilot-mobile.png)

## Test results

| Check | Result |
| --- | --- |
| Next.js production build | Passed |
| TypeScript and ESLint | Passed |
| Playwright regression suite | 20 of 20 passed on the production preview, including all industry templates and desktop, laptop, tablet and mobile route checks |
| Final chart formatting | Verified in Chrome after the INR axis refinement |

The regression suite covered lead creation and editing, shared pipeline transitions, workspace isolation, CSV import and export, real estate enquiry-to-sale flow, qualification, handover after quotation acceptance, role restrictions and assistant actions. The build and preview are local.
