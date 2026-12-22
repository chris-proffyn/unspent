# Project Status Tracker Guide

**Document Type:** Governing Pattern & Usage Guide  
**Applies To:** All Proffyn RSD Projects (Unspent project copy; document bindings adapted)  
**Audience:** Proffyn Delivery Team, Cursor (conceptual reference)  
**Status:** Canonical  

---

## 1. Purpose of This Document

This document defines **how Project Status Trackers work** in Proffyn Rapid Solution Delivery (RSD).

It is:
- A **guide and governing pattern**
- A **reference for structure, intent, and behaviour**
- **Not** a live project tracker

For each project, a **separate, project-specific document** named:

> `unspent_PROJECT_STATUS_TRACKER.md`

must be created **using the principles and structure defined here**.

---

## 2. What a Project Status Tracker Is

For Unspent, `docs/unspent_PROJECT_STATUS_TRACKER.md` is the **authoritative runtime control document** for the project.

It combines two responsibilities:

1. **State control**
   - How the project must be treated *right now*
   - What Cursor may and may not do
   - Active constraints and exclusions

2. **Execution tracking**
   - What has been completed
   - What is in progress
   - What is blocked or deferred

It replaces the need for separate “state” and “status” documents.

---

## 3. What This Guide Is Not

This document:

- ❌ Is not the live tracker; the generic governing pattern is retained in this project copy
- ❌ Is not the live runtime state document; consult this guide during bootstrap or tracker creation
- ❌ Does not contain project-specific information
- ❌ Does not track progress

It exists solely to ensure **consistency and discipline** across projects.

---

## 4. Required Behaviour Per Project

For **every new RSD project**:

1. Create a new file named `unspent_PROJECT_STATUS_TRACKER.md`
2. Base it on the structure and rules defined in this guide
3. Populate it with:
   - Current project state
   - Initial focus
   - Known constraints
   - Confirmed context from `docs/unspent_PRODUCT_DESCRIPTION.md`, `docs/unspent_BRAND_GUIDELINES.md`, and approved project requirements; do not invent state or approvals
4. Treat it as:
   - The **highest-authority project-specific document**
   - Mandatory reading at the start of every Cursor session
   - Use it to understand the high level plan and current status

---

## 5. Authority Model

Within a project, `unspent_PROJECT_STATUS_TRACKER.md`:

- Controls current project state and permitted work under the root agent rules
- Does not override approved product intent, requirements, brand decisions or non-negotiable RSD constraints
- If repository implementation and approved documentation differ, report the discrepancy and ask for guidance before changing scope

---

## 6. Maintenance Rules

- Cursor proposes tracker updates after development changes; directly updates only when explicitly authorised
- It is expected to change frequently

---

## 7. Summary

- This document defines **how trackers behave**
- Each project has **one live tracker**
- Cursor obeys the project specific tracker and keeps it accurate and up to date
- Consistency across projects is non-negotiable

This separation is intentional and critical to RSD discipline.

---

