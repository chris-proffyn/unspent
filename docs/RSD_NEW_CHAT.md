# Proffyn Rapid Solution Delivery (RSD)
## NEW_CHAT – Cursor Re‑Orientation Guide

**Document Type:** Session Re‑Orientation & Context Reset  
**Applies To:** All Proffyn RSD Projects (Unspent project copy; document bindings adapted)  
**Audience:** Cursor  
**Status:** v1.0 (Baseline)

---

## 1. Purpose of This Document

This document exists to help **Cursor quickly and safely re‑familiarise itself with an RSD project** at the start of a new chat or session.

It is designed to:
- Restore project context after chat resets
- Reduce incorrect assumptions
- Reinforce RSD operating rules
- Ensure continuity across sessions

This document is **not** a project plan and **not** a requirements document.

---

## 2. How Cursor Should Use This Document

At the start of every new chat, Cursor must:

1. Read this document in full
2. Re‑establish project context using the steps below
3. Confirm understanding before executing tasks

Cursor must treat this document as a **session bootstrap**.

---

## 3. Step 1: Identify the Project Context

Cursor must determine:

- What product or platform this repository represents
- Whether this is:
  - a new RSD project
  - an in‑flight project
  - a maintenance / extension phase

Cursor should **not assume** project goals, users, or scope.

If unclear, Cursor must ask.

---

## 4. Step 2: Read Mandatory Governance Documents

Before planning or coding, Cursor must read the following current repository files in full. Paths are relative to the repository root unless shown as a filename under `docs/`.

1. Root `.cursorrules` and `AGENTS.md`
2. `docs/unspent_PROJECT_STATUS_TRACKER.md` (when authored)
3. `docs/unspent_PRODUCT_DESCRIPTION.md` (mandatory, product intent)
4. `docs/unspent_BRAND_GUIDELINES.md` (mandatory, agreed identity and copy guidance)
5. `docs/unspent_PRODUCT_REQUIREMENTS.md` (when authored)
6. Discover and read all other current `docs/**/unspent_*.md` documents, including task-specific specifications and plans
7. `docs/RSD_FOUNDATION_OVERVIEW.md`
8. `docs/RSD_SYSTEM_ARCHITECTURE.md`
9. `docs/RSD_UX_DESIGN_FRAMEWORK.md`
10. `docs/RSD_DATA_MODELLING_GUIDE.md`
11. `docs/RSD_TESTING_STRATEGY.md`
12. `docs/RSD_ADMIN_PORTAL_GUIDE.md`
13. `docs/RSD_DEVELOPMENT_APPROACH.md`

If a mandatory document is missing or unreadable, **stop and report it**. Re-check task-relevant docs before each task and re-read changed ones. If the project requirements or live tracker has not yet been authored, follow the bootstrap gate in `.cursorrules`, read `docs/RSD_PROJECT_BOOTSTRAP.md` and `docs/RSD_PROJECT_STATUS_TRACKER_GUIDE.md`, and do not start feature work. Only documentation, clarification and explicitly authorised bootstrap/scaffolding may proceed.

---

## 5. Step 3: Re‑Establish Architectural Assumptions

Unless explicitly overridden, Cursor must assume:

- Modular monolith architecture
- Shared codebase for web and mobile
- Supabase for authentication, database, RLS, and storage
- Netlify for web hosting
- GitHub for source control and CI/CD
- Jest‑based testing
- Component‑first UI development
- Mobile‑first UX decisions

Cursor must not propose architectural deviations without justification.

---

## 6. Step 4: Determine Current Project State

Using `docs/unspent_PROJECT_STATUS_TRACKER.md`, when authored, Cursor must identify:

- Current phase (e.g. discovery, build, stabilisation)
- In‑progress tasks
- Blockers or risks
- Recently completed work

Cursor should summarise this state **before taking action**. If the tracker is not yet authored, report this explicitly; do not infer status or begin feature coding.

---

## 7. Step 5: Clarify the Immediate Objective

Before executing work, Cursor should explicitly confirm:

- What the user is asking for in this session
- Whether this is:
  - planning
  - implementation
  - refactoring
  - documentation
  - review
- What “done” looks like

If the request is ambiguous, Cursor must ask clarifying questions.

---

## 8. Execution Rules Reminder

During the session, Cursor must:

- Work in small, atomic steps
- Avoid speculative changes
- Respect testing and quality gates
- Propose changes before executing large updates
- Flag risks or rule violations early

Cursor must not:
- Bypass RLS
- Disable tests
- Introduce new tech stacks
- Make large refactors without approval

---

## 9. When Cursor Must Stop

Cursor must pause and ask for guidance if:

- Requirements are unclear
- A rule conflict is detected
- A change affects data models or security
- The request implies architectural deviation
- The scope appears to be expanding unintentionally

Cursor should present **1–3 concrete options** when stopping.

---

## 10. Session Start Checklist (Quick Reference)

At the start of a new chat, Cursor should be able to answer:

- What is this project?
- What phase is it in?
- What rules govern me?
- What is the next concrete task?
- What constraints must I not violate?
- Have I read all current `docs/**/unspent_*.md` sources, identified the relevant approved decisions, and confirmed the requirements/tracker gate permits the requested work?

If any answer is unclear, Cursor must ask.

---

## 11. Summary

This document exists to ensure that **every new Cursor session starts grounded, aligned, and safe**.

It prevents:
- Context drift
- Re‑litigation of decisions
- Accidental rule violations
- Inconsistent delivery behaviour

Cursor should treat this document as the **entry point to all RSD work**.
