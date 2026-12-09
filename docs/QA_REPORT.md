# QA report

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
