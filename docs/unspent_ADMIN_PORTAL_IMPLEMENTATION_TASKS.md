# Unspent Admin Portal Implementation Tasks

**Version:** 0.6  
**Date:** 22 December 2026  
**Status:** Plan for the approved admin portal domain. On 22 December 2026 the owner approved the specification and authorised coding. Implementation is in place. Signed-in manual checks still need the administrator password.

## 1. Sources

- [unspent_ADMIN_PORTAL_DOMAIN.md](unspent_ADMIN_PORTAL_DOMAIN.md)
- [unspent_ADMIN_PORTAL_DOMAIN_SUMMARY.md](unspent_ADMIN_PORTAL_DOMAIN_SUMMARY.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) sections 3.3, 7 and 9
- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md)
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md)
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md)
- [unspent_QUESTIONNAIRE_DOMAIN.md](unspent_QUESTIONNAIRE_DOMAIN.md)
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md)
- [RSD_ADMIN_PORTAL_GUIDE.md](RSD_ADMIN_PORTAL_GUIDE.md)
- RSD architecture, data modelling, UX, testing and development guides

## 2. Preconditions

- [x] Product owner approves the admin portal domain specification. Approved on 22 December 2026.
- [x] The admin portal section 6 implementation details are accepted or revised. Accepted on 22 December 2026.
- [x] Blocking open items are resolved or explicitly deferred with a safe interim rule. Resolved or deferred on 22 December 2026.
- [x] Admin portal scope is approved. Approved on 22 December 2026.
- [x] Owner authorises implementation of this domain. Authorised on 22 December 2026.

## 3. Implementation tasks

Do not start these tasks until section 2 is complete.

### 3.1 Data-access

- [x] 3.1.1 Add admin operations to `packages/data`. Keep UI free of direct Supabase calls.
- [x] 3.1.2 Enforce administrator checks in the data-access layer as well as the database.
- [x] 3.1.3 Fail clearly when an admin operation cannot be completed.
- [x] 3.1.4 Keep service-role keys out of client apps.

### 3.2 Schema and access control

- [x] 3.2.1 Add migrations for approved admin role, audit and any approved catalogue or questionnaire maintenance records.
- [x] 3.2.2 Enable RLS. Allow administrator paths and keep consumer owner-only paths unchanged.
- [x] 3.2.3 Document allowed and denied access paths.

### 3.3 Admin journeys

- [x] 3.3.1 Implement administrator sign-in and deny consumer access. Use email-and-password sign-in. MFA is deferred.
- [x] 3.3.2 Implement user search, view, disable and enable, with confirmation. Disable stores a flag, blocks sign-in and keeps the user's data.
- [x] 3.3.3 Keep locked-out recovery from restoring access when the account email is lost.
- [x] 3.3.4 Implement high-level system visibility without raw logs or another user's financial records.
- [x] 3.3.5 Implement pricing catalogue maintenance through an item editor and controlled file or workbook import. Edit published items directly. Use the approved catalogue rules. The controlled import file is CSV. A workbook must be saved as CSV before import.
- [x] 3.3.6 Implement questionnaire-definition maintenance without inventing new questions or viewing stored answers. Store the definition in the database and have the consumer app read that definition.
- [x] 3.3.7 Keep another user's recorded events, pots, allocations and questionnaire answers out of admin unless a later decision adds that path.
- [x] 3.3.8 Record admin actions in the audit trail.
- [x] 3.3.9 Seed the first administrator outside the portal. Allow an existing administrator to grant and revoke later administrators.

### 3.4 Interface and copy

- [x] 3.4.1 Build a web-first admin layout from shared components. The portal uses approved brand tokens from `@unspent/ui` and local labelled controls.
- [x] 3.4.2 Use approved brand identity. Do not use uncorrected tagline lockups.
- [x] 3.4.3 Show clear, actionable errors for failed admin operations and unauthorised access.
- [x] 3.4.4 Meet WCAG 2.1 AA targets, including labels, contrast and 44px tap targets. Labels and 44px targets are in the admin screens. Rendered contrast was not measured with a contrast tool.
- [x] 3.4.5 Keep admin copy from implying that Unspent holds money.

### 3.5 Verification

- [x] 3.5.1 Add Jest tests for admin helpers, catalogue money rules and unauthenticated or consumer rejection.
- [x] 3.5.2 Add tests for allowed and denied admin access.
- [x] 3.5.3 Run lint, Jest, typecheck and web build.
- [ ] 3.5.4 Manually check sign-in, user disable, catalogue maintenance, questionnaire maintenance and audit. Signed-out routes were checked. Signed-in checks still need the administrator password.
- [x] 3.5.5 Record results and propose tracker updates.

## 4. Test plan

### 4.1 Unit tests

- Admin helpers reject unauthenticated access.
- Admin helpers reject a signed-in consumer.
- A missing catalogue price does not become zero.
- Catalogue money uses integer pence.
- Questionnaire maintenance does not invent unapproved questions.

### 4.2 Integration checks

- UI admin flows call `packages/data`, not Supabase directly.
- An administrator can use only the approved admin paths.
- A consumer cannot write shared catalogue data or read admin audit records.
- Questionnaire answers remain owner-only.

### 4.3 Manual testing

- Sign in as an administrator and open the admin portal.
- Search for a user, disable the account after confirmation, then enable it.
- Add or update a catalogue item and confirm the consumer catalogue still reads published items only.
- Update questionnaire helper text or an approved option label and confirm the consumer questionnaire still follows the approved rules.
- Confirm an audit record shows who changed what and when.

### 4.4 Negative and edge cases

- Unauthenticated admin attempt.
- Signed-in consumer admin attempt.
- Disable cancelled before confirmation.
- Catalogue save with a missing price.
- Attempt to restore access after the account email is lost.
- Attempt to view another user's recorded events or questionnaire answers.
- Network or save failure.

## 5. Verification record

Admin portal coding was authorised on 22 December 2026. Implementation is in place. Signed-in manual checks still need the administrator password.

- Data tests: 30 suites, 138 tests passed, including admin helpers, catalogue money rules, questionnaire-definition rejection of invented keys, migration RLS checks and disabled sign-in.
- Workspace Jest, typecheck, lint and web build passed. The web build includes `/admin`, `/admin/sign-in`, `/admin/users`, `/admin/catalogue`, `/admin/questionnaire` and `/admin/audit`.
- Development migrations `create_admin_portal` and `admin_portal_rls` are applied. RLS is enabled on the admin tables, catalogue, profiles, questionnaire answers and recorded events.
- The first administrator was seeded outside the portal on the existing development account. That account is not disabled. The published catalogue still has 185 items. The questionnaire definition `current` is stored.
- Live role checks on 22 December 2026: `anon` cannot read admin roles, catalogue items or the questionnaire definition. A signed-in non-administrator can read the 185 published catalogue items and the questionnaire definition, cannot read retired items, admin roles, audit records, other profiles or questionnaire answers, cannot insert or update a catalogue item, cannot update the questionnaire definition, and cannot call `admin_system_counts()`. The seeded administrator can read admin roles, profiles, catalogue items and the questionnaire definition. Recorded events, pots and questionnaire answers remain owner-only policies. There is no admin select policy for those tables.
- Browser checks on the local Next.js app: opening `/admin`, `/admin/users`, `/admin/catalogue`, `/admin/questionnaire` and `/admin/audit` without a session redirects to `/admin/sign-in`. An empty sign-in shows `Enter your email address and password, then try again.` The sign-in page says the portal does not hold money. The public home page remains the secondary placeholder.
- Signed-in checks of user disable, catalogue save, questionnaire save and audit still need the administrator password. The development account was not signed out of the consumer apps.
- Controlled catalogue import accepts CSV. A workbook must be saved as CSV first. No spreadsheet library was added.

## 6. Spec verification

After implementation, review the finished code against:

- [unspent_ADMIN_PORTAL_DOMAIN.md](unspent_ADMIN_PORTAL_DOMAIN.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md)
- [unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md](unspent_PRICING_CATALOGUE_FUNCTIONAL_SPEC.md)
- [unspent_USER_PROFILE_QUESTIONNAIRE.md](unspent_USER_PROFILE_QUESTIONNAIRE.md)
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md) approved identity decisions
- RSD admin, data-access, RLS, testing and accessibility constraints

Record any deviation. Do not invent remaining open rules.

The implemented portal follows the approved domain: web admin in Next.js, `packages/data` only, admin role enforced by RLS, no service-role key in the browser, confirmation before disable, enable, grant, revoke and retire, integer pence, missing prices stay missing, questionnaire definition only, and no view of another user's recorded events, pots or answers. Deviations recorded: controlled import accepts CSV, and a workbook must be saved as CSV first; the admin screens use approved brand tokens and local labelled controls; rendered contrast was not measured with a contrast tool; signed-in manual journeys still need the administrator password.

## 7. Execution rule

Execute one task or sub-task at a time after approval. Do not start section 3 while section 2 remains incomplete.

## 8. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Draft admin portal implementation tasks created for review. Coding is not authorised. |
| 0.2 | 22 December 2026 | Recorded owner decisions for questionnaire-definition maintenance, catalogue editor plus import, and direct published-item edits. |
| 0.3 | 22 December 2026 | Recorded owner approval of admin portal scope, acceptance of section 6, and the remaining review decisions. Coding is not authorised. |
| 0.4 | 22 December 2026 | Product owner approved the admin portal domain specification. Coding is not authorised. |
| 0.5 | 22 December 2026 | Product owner authorised admin portal coding. |
| 0.6 | 22 December 2026 | Recorded the implemented admin portal, quality gates and live access checks. Signed-in manual checks still need the administrator password. |
