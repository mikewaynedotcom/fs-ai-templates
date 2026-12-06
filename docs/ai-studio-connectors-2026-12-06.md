# AI Studio Connectors — development update (2026-12-06)

AI Studio's build agent can use approved MCP connectors and custom MCP servers while building a project. This enables development grounded in real documents, schedules, design assets, data and supported actions. Connections may be scoped to individual projects and accounts. Read tools default to allow; write/delete tools default to ask. Individual permissions and audit activity are available. Use least privilege; do not enable blanket future permissions.

**Important:** the builder connection is not proof that the deployed app inherits OAuth, credentials or MCP calls. Runtime integrations need independently verified supported APIs/server functions, server-side secrets, per-user and tenant authorization, and usage/cost controls. Test with synthetic data and explicit authorization before real customer data, external actions or billing. No credentials in source, browser storage or logs. No app runtime, deployment, billing or account changes are made by this note.

For FS Help: document project-scoped access, account selection, custom server setup, per-tool approvals, audit logs and the build/runtime distinction. Verify the published help article before linking customers to it.

## Project-specific implication
Template maintainers: no template should ship with creator-owned connections or credentials; separately test each intended runtime integration.
