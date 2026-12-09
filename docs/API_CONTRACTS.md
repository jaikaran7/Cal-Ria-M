# API contracts

The frontend defines TenantScope, Lead, LeadInput, CRMService, PermissionContext, IntegrationConfig and AIActionPreview in src/crm.ts. LeadInput is validated with Zod. The core mock service provides list, save and remove. The local adapter checks that the requested workspace and organisation match before mutating its store.

| Proposed endpoint | Request and response |
| --- | --- |
| GET /workspaces/:workspaceId/leads | Filters, sort and cursor → page of Lead records |
| POST /workspaces/:workspaceId/leads | Validated LeadInput → Lead |
| PATCH /workspaces/:workspaceId/leads/:id | Partial LeadInput and version → Lead |
| DELETE /workspaces/:workspaceId/leads/:id | Record identifier and version → deletion receipt |
| GET /workspaces/:workspaceId/config | Module, record-field, dashboard and pipeline configuration |
| POST /workspaces/:workspaceId/ai/previews | Context and requested action → scoped proposed action and evidence |
| POST /workspaces/:workspaceId/ai/previews/:id/approve | Preview identifier and idempotency key → execution audit |

The server should resolve organisation and role from authentication, enforce resource-level permissions, validate dates and currency amounts, and own write concurrency and idempotency. Map the current string-based operational examples to domain-specific types before integration. Workflow, communications and research need status and job contracts. Store integration secrets and file metadata server-side.
