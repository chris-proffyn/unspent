# AGENTS.md — Unspent

These repository-wide instructions apply to every coding, planning, testing, design, refactoring and review task in Unspent.

## Mandatory context

1. Read [the root Cursor rules](.cursorrules), which also define the RSD execution and safety baseline.
2. Read [RSD_NEW_CHAT.md](docs/RSD_NEW_CHAT.md) to restore context.
3. Read [unspent_PRODUCT_DESCRIPTION.md](docs/unspent_PRODUCT_DESCRIPTION.md) and [unspent_BRAND_GUIDELINES.md](docs/unspent_BRAND_GUIDELINES.md) in full.
4. Discover and read every other project-specific Markdown document matching `docs/**/unspent_*.md`, including the live status tracker, approved requirements, domain specifications and plans when they exist.
5. Read the mandatory RSD guides listed in `.cursorrules` and all task-relevant guidance. Re-check relevant documentation and read changes before each task.

Do not rely on old chat summaries or invent missing requirements. If a mandatory file is missing, unreadable or its decisions conflict with approved guidance, stop and report the precise issue.

## Bootstrap gate

The product description and brand guidelines are mandatory now. The project also requires `docs/unspent_PRODUCT_REQUIREMENTS.md` and `docs/unspent_PROJECT_STATUS_TRACKER.md` before feature implementation. If they are absent, follow [RSD_PROJECT_BOOTSTRAP.md](docs/RSD_PROJECT_BOOTSTRAP.md) and [RSD_PROJECT_STATUS_TRACKER_GUIDE.md](docs/RSD_PROJECT_STATUS_TRACKER_GUIDE.md). Only documentation, clarification and explicitly authorised bootstrap/scaffolding may proceed. Do not fabricate approvals or project state.

## Execution and verification

- The tracker controls current state and permitted work; requirements control feature scope; product description controls positioning; brand guidelines control agreed identity and user-facing language. Proposed decisions remain proposed.
- Respect all RSD architecture, security, accessibility and testing constraints. Stop and ask on conflicts or unapproved exceptions.
- In the task plan, identify the relevant project-specific documents/sections and the applicable constraints. Implement and test the smallest authorised change. Check completed code, copy and UI against those sources; document deviations or seek approval.
- All Unspent-specific documentation uses the `unspent_` prefix under `docs/`. Root agent configuration files and the generic RSD documents retain their required names.
- Do not overwrite governance documents or create new approved decisions without authorisation.

The checked-in repository documents are authoritative for development. Keep new and revised Unspent documents in `docs/`; refresh distribution bundles when the documents change.
