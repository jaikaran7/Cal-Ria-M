# Design system

Cal-Ria-M uses cool-grey canvas, white surface layers and a cobalt accent. A floating icon rail separates frequent CRM destinations from the expanded module list. Current routes, workspace labels and action menus remain contextual. The rail gives icon controls accessible names and focus or hover tooltips.

The visual reference is Orbix Studio's Syntrix dashboard. Cal-Ria-M adapts its circular navigation, pill-shaped actions, asymmetric surfaces, blue and warm accent palette, and curved chart treatment. The CRM uses its own layout and record workflows. [Orbix Studio reference](https://dribbble.com/shots/27440251-Fintech-Banking-Dashboard-UI-Design)

| Element | Default |
| --- | --- |
| Typography | Self-hosted variable Manrope, 13 px base |
| Page headings | 25–34 px with viewport scaling |
| Accent | Cobalt `#3751E6` |
| Light canvas and ink | `#EFF0F3` and `#1B191A` |
| Large surfaces | 18 px radius and a light edge or shadow |
| Actions and status badges | Pill geometry, 36 px standard action height |
| Navigation | Compact floating rail, full module list when expanded, drawer on tablet and mobile |
| Analytics | Asymmetric chart and KPI stack, data-derived curves, restrained area fill, comparison color and hover tooltip |

Theme tokens live in `app/design-system.css`. Shared panel, action, table, form, dialog and tab treatments are consumed by the core CRM, operational modules, AI studios and administration. Feature styles retain interaction-specific arrangements such as the inbox columns and workflow editor. New views can compose the shared `panel`, `button`, `badge`, `table-wrap`, `segmented` and `form-grid` classes.

Native dialogs retain browser modal focus handling. Data-heavy panes scroll within their own surfaces. The month calendar fits all seven columns on mobile. Motion is limited to control transitions and respects reduced-motion preferences. Manrope is bundled under the SIL Open Font License.

## Business workflows

Contextual navigation moves beyond the rail without exposing every module at once. New business screens compose the existing panels, tabs, dialogs and actions. The quotation workspace uses a customer context column, editable form and printable document. On narrow viewports the same panels stack in reading order, and dense lists scroll within their own surfaces. The document uses business-specific typography, a restrained brand rule and a clean invoice-style table.
