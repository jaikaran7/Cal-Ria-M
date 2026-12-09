# BoardUI component audit

The registry returned the full free and Pro catalogue. License status reported no active Pro license. Free options include the area and grouped-bar cards, progress rings and meters. Dedicated stacked area, funnel, radial, activity-ring and calendar application blocks are Pro. The free agent-chat starter includes a backend contract and its own navigation, so this CRM retains its simulation and uses presentation primitives.

| Route or screen | Current components and friction | Proposed composition, replacements and retained behavior | Status |
| --- | --- | --- | --- |
| Global shell and actions | Flat sidebar, repeated module links, custom search | Permission-aware collapsible groups, registry Command Palette, counters and grouped results. Retain hash compatibility and workspace state. | Reworked |
| Dashboard | Equal KPI tiles; action strip and chart dominate | One sales analysis panel, a compact metric rail and next-work list. Retain real filtered figures. | Reworked |
| Leads | Controls and all columns compete with identity | Searchable records and compact filters; retain TanStack, CSV preview/export and selection. | Reworked |
| Lead detail | Flat property definition list, many workflow buttons | Identity header, stage and qualification, tabbed customer dossier, risk meters, scheduled work and contextual overflow. Retain audit and linked records. | Reworked |
| Pipeline | Horizontally scrolling board with stage selectors | Use the Sales group and common search. Keep drag-and-drop and the keyboard stage selector. | Migrated shared shell and record search; board retained |
| Qualification | Separate form and results | Keep criteria and validation; link directly from customer decision panel. | Reviewed · workflow-specific layout retained |
| Contacts, companies | Generic list/CRUD | Searchable lists open context-preserving detail drawers. Retain CRM relationships and editing. | Migrated shared record lists and detail drawers |
| Inbox | Thread filters and split pane | Keep the thread and message split view, with search and navigation in the shell. | Migrated shared shell; conversation UI retained |
| Telecalling, call detail | Queue and contextual transcript | Preserve consent, local transcript and evidence; surface launch from lead panel. | Reviewed · workflow-specific layout retained |
| Voice studio | Inputs, recording, simulated results | Retain local recording and playback. Candidate progress and notification. | Reviewed · workflow-specific layout retained |
| Quotations, queues, history | Many related view controls | Show the common queues as contextual views and put additional states, templates and history in overflow. | Reworked queue navigation and overflow |
| Quotation editor, templates, price books | Context, line items and preview | Retain math, print layout, approvals and document settings. Candidate number fields and drawers. | Reviewed · workflow-specific layout retained |
| Customer quotation portal | Separate responsive document | Preserve public-facing layout and local token handling. | Reviewed · workflow-specific layout retained |
| Property overview | KPI strip, activity and duplicated module tabs | Dedicated Properties sidebar; keep portfolio links and enquiry/visit trends. | Reworked |
| Property enquiry inbox | Info and simulation actions | Preserve attribution, assignment, consent and WhatsApp safeguards. | Reviewed · workflow-specific layout retained |
| Properties, projects, inventory | Grid, table and floor/plot layouts | Keep views and status rules, enrich filters and unit drawer with numeric primitives. | Reworked |
| Property matching | Requirement form and matches | Keep scoring and shortlist; use record links and contextual actions. | Reviewed · workflow-specific layout retained |
| Site visits | Weekly grid and raw date/time | Preserve weekly schedule and slot contract; add calendar-assisted planning. | Reworked |
| Reservation and booking | State transitions and payment actions | Use stock-state chips and preserve approvals, payment and reservation locks. | Migrated shared shell and semantic status chips |
| Property agents, automation, integrations | Dedicated tools within property workspace | Place agents under Properties, and rules and integrations under Automation. Keep the existing editors. | Migrated property navigation; tools retained |
| Operations and project detail | Work queues and customer delivery detail | Preserve acceptance handoff, task dependencies and related financial rows. | Reviewed · workflow-specific layout retained |
| Tasks, calendar | Native calendar and task forms | Put the activity routes together and open a task from search in a detail drawer. Keep recurrence and calendar controls. | Reworked activity discovery, task deep links and shared views |
| Catalogue, bookings, payments | Generic CRUD views | Keep industry terminology and operations records; candidate compact data table. | Reviewed · workflow-specific layout retained |
| Owner assistant, memory | Evidence panes and local action previews | Retain human approval and simulation. Candidate accordion for sources. | Reviewed · workflow-specific layout retained |
| Intelligence, research, knowledge | Workspace-specific tools | Retain evidence and data contracts. Prefer contextual evidence over adding chat screens. | Reviewed · workflow-specific layout retained |
| Automation, agent studio | Workflow canvas and agent tools | Retain React Flow and mock actions; discover via Automation group. | Reviewed · workflow-specific layout retained |
| Analytics, marketing | Operational reports and campaign tools | Use Reports and the shared search, status and pagination primitives on report records. Retain chart calculations. | Migrated shared record controls; report charts retained |
| Admin, platform, security, subscription | Separate routes and repeated route strip | Put all destinations in Settings group. Preserve permissions and mock controls. | Reworked |
| Settings and onboarding | Section views and local auth wizard | Use the Settings group and accessible switches for controlled flags. Retain role, template and onboarding steps. | Migrated settings switches and navigation; wizard retained |
| Copilot, walkthrough | Contextual drawer and modal | Keep both contextual. Use BoardUI evidence accordions and meters inside the simulation. | Migrated evidence disclosure and comparison meters; simulation retained |
| Customer visit portal | Slot booking via local token | Preserve public-facing flow and separate chrome. | Reviewed · workflow-specific layout retained |

## Primitive selection

Command Palette and Dropdown address route discovery and secondary actions. Avatar and Counter support identity and unread state. Tabs, Accordion, Meter, Select, Date Picker, Date Calendar, Number Field, Search Field and File Upload fit the customer and property workspaces. Context Menu is supplemental because actions need a visible entry point. Popover, Combobox and Radio fit anchored controls and long lists, but current native fields are retained where conversion would change date/time or submission contracts. Data Table is a candidate for read-only or simple lists. Existing CRM bulk operations and specialised stock and pipeline layouts retain their own rendering and state. Pagination and Switch are suitable for list controls and settings where their existing interaction contract can be preserved.


## Source in use

| Component | Where it is used |
| --- | --- |
| Command Palette, Counter, Skeleton, Notification | Shell search, notification count, module loading and feedback |
| Dropdown and Context Menu | Overview actions, lead actions, quotation views and property unit shortcuts |
| Tabs, Pill Tab, Accordion | Lead dossier, contextual business views and evidence disclosures |
| Avatar, Chip, Select, Meter, Progress Bar | Lead identity and signals, stock status, stage changes and quotation counts |
| Search Field, Pagination | CRM and operational listings |
| Drawer, Modal, File Upload | CRM record details, property stock, appointments and local document references |
| Number Field, Date Calendar, Date Picker | Unit measurements and INR pricing, visit navigation and slot date selection |
| Switch | Controlled workspace settings |
| Orders Chart Card, Revenue Chart Card, Table | Filtered dashboard activity, value and owner totals |

The native availability matrix, pipeline drag-and-drop, quotation paper renderer and React Flow editor remain specialised CRM UI. A full BoardUI Data Table replacement would require reimplementing the existing bulk selection and CSV behavior. The proposed notification-center inbox, CRM-specific automated agent widgets and paid visualisation variants were evaluated as alternatives. Some screens still use their existing local composition under the shared shell and controls, as marked in the checklist.
