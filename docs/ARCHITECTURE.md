# Architecture

Next.js App Router hosts a client-side workspace shell. The browser hash addresses modules and record views. Zustand holds workspace-scoped state and persists it to localStorage. The shell hydrates persisted state after mount to avoid mismatched server-rendered content.

| Source | Responsibility |
| --- | --- |
| src/crm.ts | Tenant and lead types, industry registry, sample data, validation, store, mock lead adapter |
| src/shell.tsx | Workspace navigation, application controls, command palette, record routing |
| src/dashboard.tsx and src/records.tsx | Reports, shared lead and deal records, forms, pipeline and record details |
| src/modules.tsx | Operational collections, inbox, bookings, payments, quotations and analytics |
| src/studios.tsx | Intelligence, research, Copilot, agents, voice, workflows and knowledge |
| src/settings.tsx | Auth, onboarding, workspace settings, organisation admin and platform admin |

Cross-module links use workspace-local record IDs. Operational entities are grouped under extra.ops and extensions have scoped keys in WorkspaceData.extra. The workspace store owns the current fixture state. The typed mock adapter handles core lead writes. Other modules currently persist through feature-level store updates and need adapter boundaries before production migration.

Production needs authenticated organisation and workspace IDs, versioned records, backend authorization, server-side filtered pagination, durable audit logs, and persistent storage for tenant configuration. Client roles are demonstration state.
