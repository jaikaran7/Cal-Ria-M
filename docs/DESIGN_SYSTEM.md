# Design system

Cal-Ria-M uses a warm-neutral canvas, white work surfaces and a restrained forest-green brand accent. A single labeled primary sidebar carries the module navigation. The lightweight header holds workspace context and global actions. Real-estate subviews keep a local tab row because they are tightly related destinations within one workspace; other modules use the sidebar and their own view controls.

The visual reference is Orbix Studio's Syntrix dashboard. Cal-Ria-M adapts its circular navigation, pill-shaped actions, asymmetric surfaces, blue and warm accent palette, and curved chart treatment. The CRM uses its own layout and record workflows. [Orbix Studio reference](https://dribbble.com/shots/27440251-Fintech-Banking-Dashboard-UI-Design)

| Element | Default |
| --- | --- |
| Typography | Self-hosted variable Manrope, 13 px base |
| Page headings | 25–34 px with viewport scaling |
| Accent | Forest green `#356253`; semantic clay `#BD7947` for visit and comparison cues |
| Light canvas and ink | `#F3F3F0` and `#242927` |
| Large surfaces | 12–14 px radius for work panels with light edge and restrained shadow |
| Actions and status badges | Pill geometry, 36 px standard action height |
| Navigation | Labeled collapsible sidebar, contextual settings links and a mobile drawer |
| Analytics | Asymmetric chart and KPI stack, data-derived curves, restrained area fill, comparison color and hover tooltip |

Theme tokens live in `app/design-system.css`. Shared panel, action, table, form, dialog and tab treatments are consumed by the core CRM, operational modules, AI studios and administration. Feature styles retain interaction-specific arrangements such as the inbox columns and workflow editor. New views can compose the shared `panel`, `button`, `badge`, `table-wrap`, `segmented` and `form-grid` classes.

Native dialogs retain browser modal focus handling. Data-heavy panes scroll within their own surfaces. The month calendar fits all seven columns on mobile. Motion is limited to control transitions and respects reduced-motion preferences. Manrope is bundled under the SIL Open Font License. The real-estate overview uses five priority measures and dissimilar compositions for chart, queue, visits, portfolio, acquisition, workload and automation; it does not give every measure the same card treatment.

## Business workflows

Contextual navigation moves beyond the rail without exposing every module at once. New business screens compose the existing panels, tabs, dialogs and actions. The quotation workspace uses a customer context column, editable form and printable document. On narrow viewports the same panels stack in reading order, and dense lists scroll within their own surfaces. The document uses business-specific typography, a restrained brand rule and a clean invoice-style table.
