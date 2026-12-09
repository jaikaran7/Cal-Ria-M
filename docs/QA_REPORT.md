# QA report

## Product UX refinement — 9 December 2026

The final local optimized build was served on loopback at `http://127.0.0.1:3016`. Chromium screenshots were inspected for the real-estate overview, property matching, inventory floor matrix, property cost sheet, product walkthrough and mobile dashboard/walkthrough.

| Check | Result |
| --- | --- |
| Strict TypeScript (`npm run typecheck`) | Passed |
| ESLint (`npm run lint`) | Passed |
| Optimized production build (`CRM_BUILD_DIR=.next-refinement npm run build`) | Passed |
| Playwright against optimized build | 20 passed, 0 failed |
| Route viewport sweep | Desktop, laptop, tablet and mobile; route coverage included all CRM views and industry forms |
| Product UX checks | Dashboard metrics/nav, demo routing/reset, mobile overflow, real-estate lead-to-sale, connector state, CRM CRUD, workspace isolation, forms, quotations and responsive inbox |

The successful real-estate workflow covered a new enquiry, duplicate check, simulated response, qualification, available-property matching, property sharing, customer site booking, reminder, visit completion, cost sheet edits, approval, simulated delivery/acceptance, reservation, payment, booking, deal close and inventory/dashboard refresh. The initial browser run failed because sandbox permissions prevented the loopback server from binding; rerunning with the approved local-network permission passed. A stale test assertion for the retired “Closed deals” metric was updated to verify the redesigned live “Sales value” measure.

Visual evidence: [before](screenshots/refinement/real-estate-overview-before.png) · [after](screenshots/refinement/real-estate-overview-after.png) · [mobile](screenshots/refinement/real-estate-overview-mobile.png) · [matching](screenshots/real-estate/matching.png) · [floor matrix](screenshots/refinement/inventory-floor-matrix.png) · [cost sheet](screenshots/refinement/property-cost-sheet.png) · [walkthrough](screenshots/refinement/product-walkthrough.png).

Remaining limits: Chromium only, no screen-reader test, and no real providers, calls, messages, payments or external integrations. Mock local-storage state and simulated approvals are not production security or concurrent inventory controls.

The prototype uses simulated behaviour for all data and integrations. Browser verification runs against localhost with an isolated Chromium context. This report records checks as they finish.

## Browser coverage

- Main Playwright suite covers dashboard filters, command palette keyboard flow, favourites, dark mode, 390 px mobile navigation, workspace switching and reload persistence.
- Core record tests cover creation, editing, board drop events, the stage selector, saved views, filtering, CSV preview and download, and confirmed deletion.
- Targeted Chrome smoke checks covered AI onboarding and password reset, team invitation and audit entries, platform tenant status, field configuration propagating into the lead form, and industry-aware catalogue data.
- Operational smoke checks covered company-to-lead navigation, contact creation/deletion, recurring tasks and calendar persistence, inbox replies and follow-ups, quote tax and discount calculation, overpayment handling, receipts, marketing comparisons and export.
- AI smoke checks covered verification and override, simulated research import, agent playground, voice transcripts, React Flow validation and execution trace, knowledge responses and Copilot approval creating a shared task.

Chrome desktop and a 390 px mobile viewport were exercised, including dark mode. Browser test coverage does not extend to all role and module combinations, all industry templates, non-Chromium browsers, or formal screen reader and contrast audits. Native drag events were verified via a browser DataTransfer and DOM events.

[Desktop dashboard](screenshots/overview.png) · [Pipeline](screenshots/pipeline.png) · [Inbox](screenshots/inbox.png) · [Automation](screenshots/automation.png) · [Settings](screenshots/settings.png) · [Mobile dark theme](screenshots/mobile.png)

## Final results

| Check | Result |
| --- | --- |
| TypeScript strict check | Passed |
| ESLint | Passed |
| Next.js optimized production build | Passed |
| Repository Playwright suite | 4 passed |
| Targeted studio, settings and operations smoke checks | Passed for the scenarios above |

The record-to-task test also verifies that an existing seeded task survives the write and that demo Viewer access can be restored to Owner through the accessible profile control.

## Syntrix-inspired redesign

The redesign was compared visually with the exact Orbix Studio shot. Cal-Ria-M retains a separate module layout and CRM workflows while adopting the reference's cool canvas, light panels, compact circular navigation, cobalt pill controls, coloured metric stack and curved chart styling. [Reference design](https://dribbble.com/shots/27440251-Fintech-Banking-Dashboard-UI-Design)

Ten Playwright tests passed across the full route run and the separate industry-template run. It checked 24 route and record views in Chrome at 1440, 820 and 390 px, for 72 rendered views, with zero page exceptions or page-level horizontal overflow. The review led to a seven-column mobile calendar, shorter scrollable lists in mobile studios, and compact controls in narrow headers. Wide tables and kanban columns retain deliberate scrolling inside their panels.

The inherited regression tests covered record CRUD, pipeline drops, follow-up creation, workspace isolation, CSV and viewer permissions. New checks exercised rail expansion, organisation and workspace switches, and mobile inbox, Copilot and sign-in dialogs. Strict TypeScript, lint and the production build passed. The viewport sweep covered the general-business workspace. A separate browser test applied all 11 templates and checked their lead forms and enabled catalogue labels. Cross-browser and formal assistive-technology testing remain outside this QA pass.

[Desktop route review](screenshots/route-review-desktop.jpg) · [Tablet route review](screenshots/route-review-tablet.jpg) · [Mobile route review](screenshots/route-review-mobile.jpg)

## Business Management expansion

The local optimized build was served at http://127.0.0.1:3011 for the final test sweep.

| Check | Result |
| --- | --- |
| Strict TypeScript, ESLint, optimized Next.js build | Passed |
| Playwright against the compiled build | 15 passed |
| Route sweep | 35 views × 4 sizes. Desktop 1440, laptop 1100, tablet 820 and mobile 390 px. No page errors or unintended main-view horizontal overflow. |
| End-to-end journeys | New Interiors workspace on desktop and new Events workspace on mobile. Each creates a lead, records qualification, confirms call consent, generates and edits a quote, approves and simulates delivery, accepts in the local customer portal, and creates a project and linked tasks. |
| Revision integrity | Interiors revised an approval candidate and compared the retained ₹5,900.00 original against the ₹7,080.00 revision before approving the new version. |
| Pricing, templates and owner assistant | Approved a price and used it in the editor, activated a versioned template, then confirmed an owner-assistant preview and checked the created task. |
| Additional smoke checks | Voice timer controls and edited transcript, image preview and reviewed extraction, five-file template intake, and print media without portal controls. |

Reviewed rendered dashboard, route contact sheets, editor, approval, template designer, customer portal, operations, mobile voice intake, and print views. Browser QA used Chromium. Screen-reader testing, other browser engines, long-document pagination, real media and production integrations remain unverified. One development-server run hit a stale chunk during edits. The final sweep used the stable compiled build.

[Dashboard](screenshots/business/dashboard.png) · [Editor](screenshots/business/quote-editor-desktop.png) · [Approval](screenshots/business/owner-approval-desktop.png) · [Mobile portal](screenshots/business/customer-portal-mobile.png) · [Print preview](screenshots/business/print-preview.png)

[Desktop routes](screenshots/business/route-review-desktop.jpg) · [Laptop routes](screenshots/business/route-review-laptop.jpg) · [Tablet routes](screenshots/business/route-review-tablet.jpg) · [Mobile routes](screenshots/business/route-review-mobile.jpg)

## Real Estate workspace

The compiled build at http://127.0.0.1:3013 passed strict TypeScript, ESLint, the production build and all 17 Playwright tests. The end-to-end property check covered Meta capture, duplicate rejection, round-robin assignment, 40-second simulated acknowledgement, qualification, availability-based matching, sharing, mobile customer booking, reminder, visit completion, cost sheet edits, owner approval, customer acceptance, reservation, payment, booking, deal closure and the sold stock/dashboard update. A second check verified that a recorded reply stops inactivity follow-up and that connector test results retain disconnected status.

The existing industry regression exercised the configurable intake form after restoring the template fields. A separate Chrome smoke check verified plot status and pricing history, CSV import with quoted fields, and manual routing into the unassigned queue. Visually reviewed 12 property routes at 1440, 820 and 390 pixels, plus the cost sheet and mobile booking journey. No unintended main-view horizontal overflow was found in the viewport sweep. Real providers, concurrent multi-browser reservations and scheduled jobs remain outside this local QA run.

[Overview](screenshots/real-estate/estate-overview.png) · [Matching](screenshots/real-estate/matching.png) · [Mobile booking](screenshots/real-estate/customer-visit.png) · [Cost sheet](screenshots/real-estate/cost-sheet.png) · [Inventory after sale](screenshots/real-estate/inventory-matrix.png)

[Desktop review](screenshots/real-estate/workspace-desktop.jpg) · [Tablet review](screenshots/real-estate/workspace-tablet.jpg) · [Mobile review](screenshots/real-estate/workspace-mobile.jpg)
