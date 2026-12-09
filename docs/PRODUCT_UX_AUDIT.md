# Product UX audit and refinement

## Audit scope

Reviewed the App Router pages, hash-based shell destinations, feature modules, CRM and business stores, industry registry, real-estate data adapter, product/AI/API specifications, requirement coverage, route map, progress notes, QA reports and saved desktop/tablet/mobile screenshots. The application is a client-side multi-workspace prototype. Data is stored per workspace in browser local storage.

## Findings and changes

| Finding | Effect | Change in this pass |
| --- | --- | --- |
| The main module links, a contextual horizontal module menu and the real-estate tab bar repeated destinations. | Users saw three layers of navigation and could mistake the real-estate view for a separate app. | Kept the labeled sidebar as primary navigation. Removed the duplicate general module row. Kept local real-estate tabs for its related views and settings navigation where needed. |
| Overview and a separate “Real estate” item opened the same dashboard. “Previous quotation workspace” exposed a second quotation entry. | Duplicate entry points made module boundaries unclear. | Removed these duplicate links from primary navigation. Existing hash routes still resolve for compatibility. |
| The property overview put inventory availability first and presented twelve same-weight metrics together. | The owner had to scan a portfolio report before seeing leads or what required action. | Rebuilt the overview around five priority measures, an enquiry-to-visit chart and funnel, manager queue, visit schedule, project stock, source economics, agent workload and automation activity. |
| Real-estate fixtures had many lead stages but no linked qualification, attribution, call or visit examples. | The dashboard showed zeros and deeper features had to be manually prepared. | Seeded local real-estate context from the same leads: source/campaign metadata, requirements, conversations, calls, rule traces and linked visits. Lead stage mix now covers the sales lifecycle. |
| Qualification, matching, visits, cost sheets and reservations live in separate views. | Users could perceive unrelated tools when navigating a deal. | Existing linked IDs remain the source of truth. The walkthrough calls out the inherited customer, requirements, project, unit, agent, price and accepted quote connections at each handoff. |
| “Simulated” boundaries could be missed when presenting. | A demo could imply that ads, messages, calls, payments or customer links were live. | Added an explicit DEMO WORKSPACE label and a presenter guide that identifies simulation limits at each step. Integration cards continue to show Disconnected. |
| No concise presenter starting point existed. | Team members needed prior route knowledge to demonstrate the prototype. | Added an in-app walkthrough with route links, presenter cues, a short universal path and a reset option for the real-estate workspace. |

## Canonical information and duplicate-entry audit

- A customer is one CRM lead/contact record. Quote drafts, calls, captures, visits, requirements and reservations reference its lead ID.
- Lead source, campaign, ad-set, ad, UTM, consent, replies and assignment trace are kept on the real-estate capture linked to that lead.
- Qualification responses are keyed by lead ID and feed matching. Property recommendations use the linked requirement record and filter to available inventory.
- A visit references the customer, unit and assigned agent. Its project location is inherited from the unit’s project unless the visit host edits the meeting point.
- A cost sheet references its lead and unit. Its base price is populated from the selected unit and labelled with its source. Quote calculations stay deterministic.
- Reservations reference an accepted quote, customer and unit. They update that unit’s availability. A duplicate active reservation is rejected in the local workflow.
- Contact communication and CRM activity are shared through the lead timeline where those events are available. Legacy workflows remain supported where migration is not safe.

## Remaining product issues

- Lead and opportunity stages still share one CRM lifecycle; independent deal records and configurable multi-pipeline entities remain a backend/product decision.
- Some generic workspace forms still expose broad fields before progressive disclosure. A complete per-form content audit and sub-industry-specific layout remains open.
- Existing owner-assistant and customer-inbox workspaces are deliberately separate. They have different audiences and permissions.
- Demo progression is a presenter guide with deep links, not an auto-running scripted transaction. The presenter confirms each simulated business action in its normal workflow UI.
- Local customer links and inventory locks do not provide authenticated external access or cross-device concurrency.

## Visual review artifacts

Before/after: [baseline overview](screenshots/refinement/real-estate-overview-before.png) · [redesigned overview](screenshots/refinement/real-estate-overview-after.png). Also reviewed the [mobile dashboard](screenshots/refinement/real-estate-overview-mobile.png), [property matching](screenshots/real-estate/matching.png), [floor matrix](screenshots/refinement/inventory-floor-matrix.png), [property cost sheet](screenshots/refinement/property-cost-sheet.png) and [guided demo](screenshots/refinement/product-walkthrough.png).

The redesign was inspected in Chromium at desktop and mobile sizes. The real-estate workspace still uses local tabs for its closely related subviews; the general-purpose duplicate module row was removed. The CRM pipeline remains a shared lead lifecycle pending a separate product decision about independent opportunity entities. Real calls, messaging, authentication and external integration remain simulated.
