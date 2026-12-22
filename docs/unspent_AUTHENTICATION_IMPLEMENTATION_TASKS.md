# Unspent Authentication and Account Lifecycle Implementation Tasks

**Version:** 0.6  
**Date:** 22 December 2026  
**Status:** Plan for the approved authentication domain. Coding authorised on 22 December 2026. The development Supabase project is provisioned. Execute one task at a time.

## 1. Sources

- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md)
- [unspent_AUTHENTICATION_DOMAIN_SUMMARY.md](unspent_AUTHENTICATION_DOMAIN_SUMMARY.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F01`, `US-F02`, `US-D01`, `US-D11`
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md)
- RSD architecture, data modelling, UX, testing and development guides

## 2. Preconditions

- [x] Product owner approves the authentication domain specification.
- [x] Blocking `US-D11` items for this build are resolved or explicitly deferred with a safe interim rule.
- [x] Eligibility-check approach for 18+ and UK bank-account holder is decided or explicitly deferred. Age is checked by self-declaration. A UK bank account holder is not required for V1.
- [x] Owner authorises implementation of this domain.
- [x] Development Supabase project exists before live authentication verification.
- [ ] Updated Unspent privacy policy exists before production launch.

## 3. Implementation tasks

### 3.1 Data-access and configuration

- [x] 3.1.1 Extend `packages/data` with authentication operations. Keep UI free of direct Supabase calls.
- [x] 3.1.2 Read only public Supabase URL and anon key from environment configuration.
- [x] 3.1.3 Fail clearly when public configuration is missing.
- [x] 3.1.4 Ensure no service-role key is read or logged by client apps.

### 3.2 Schema and access control

- [x] 3.2.1 Add a migration for the user profile/workspace ownership record.
- [x] 3.2.2 Enable RLS and owner-only policies for that record.
- [x] 3.2.3 Document allowed and denied access paths.

### 3.3 Authentication journeys

- [x] 3.3.1 Implement mobile sign-up using the approved auth method.
- [x] 3.3.2 Require acceptance of the privacy notice or terms, and an 18+ self-declaration, before account creation. Do not require a UK bank-account-holder check.
- [x] 3.3.3 Implement email verification handling.
- [x] 3.3.4 Implement mobile sign-in and session restore.
- [x] 3.3.5 Implement sign-out.
- [x] 3.3.6 Implement in-app password reset only. Do not add other recovery methods. If the account email cannot be reached, treat the account as unrecoverable.

### 3.4 Workspace and settings

- [x] 3.4.1 Create or load the signed-in user's private workspace.
- [x] 3.4.2 Prevent unauthenticated access to workspace and settings.
- [x] 3.4.3 Add account settings entry for notification preferences and data controls, without inventing unresolved `US-D05` rules.
- [x] 3.4.4 Refer data requests to the privacy policy. Do not add an extra data-viewing screen, download or export.
- [x] 3.4.5 Implement account deletion from settings: confirm, then type `confirm`, then delete immediately and retain no account data.
- [x] 3.4.6 Keep V2 banking and Plus controls out of V1 settings.
- [x] 3.4.7 Do not implement admin portal disable or support flows in this domain.

### 3.5 Interface and copy

- [x] 3.5.1 Build mobile-first auth and settings screens from shared components.
- [x] 3.5.2 Use approved brand colours and logo artwork. Do not use uncorrected tagline lockups.
- [x] 3.5.3 Show clear, actionable errors for invalid input, failed sign-in, unverified email and network failure.
- [x] 3.5.4 Meet WCAG 2.1 AA targets, including labels, contrast and 44px tap targets.

### 3.6 Verification

- [x] 3.6.1 Add Jest tests for data-access auth helpers and configuration failures.
- [x] 3.6.2 Add tests for allowed and denied workspace access.
- [x] 3.6.3 Run lint, Jest, typecheck and web build.
- [x] 3.6.4 Manually check mobile sign-up, verification, sign-in, settings entry and sign-out after Supabase is provisioned.
- [x] 3.6.5 Record results and propose tracker updates.

## 4. Test plan

### 4.1 Unit tests

- Public config reader accepts Next.js and Expo public variables and rejects missing values.
- Auth data-access helpers map success and failure without leaking secrets.
- Session helpers treat missing or expired sessions as signed out.

### 4.2 Integration checks

- UI auth flows call `packages/data`, not Supabase directly.
- Signed-in user can load only their own workspace record.
- Signed-out or other-user access is denied.
- Settings screen is reachable only when signed in.

### 4.3 Manual testing

- Create an account on a mobile viewport or device, including privacy-notice or terms acceptance.
- Complete or observe email verification once Supabase and email delivery exist.
- Request a password reset from the app.
- Sign in, open settings, sign out.
- Delete an account after confirming and typing `confirm`, and confirm the data is gone.
- Confirm V1 settings do not offer bank connection, Plus purchase, extra data viewing, download or export.
- Confirm errors are readable and actionable.

### 4.4 Negative and edge cases

- Wrong password.
- Unverified email, if verification is required before workspace use.
- Missing environment configuration.
- Network failure during sign-in or sign-out.
- Attempt to open another user's workspace.
- Empty or invalid email and password fields.
- Password reset when the account email cannot be reached.
- Account deletion cancelled before `confirm` is typed.
- Attempt to create an account without accepting the privacy notice or terms.
- Attempt to create an account without the 18+ self-declaration.

## 5. Verification record

22 December 2026:

- Local lint, Jest, typecheck and web build passed.
- Jest covers auth helpers, public config failures, eligibility checks, deletion confirmation, and mocked workspace load/create/deny paths.
- Live sign-up, email verification, session restore, sign-in, settings entry and sign-out succeeded on the iOS simulator against the development Supabase project.
- Password-reset email request succeeded. Completing the new password in the app is **on hold**: the reset email link opened outside the simulator, so the owner could not return to the app to set a new password.
- Account deletion succeeded on the iOS simulator after confirm and typing `confirm`. The app returned to sign-in, a later sign-in attempt failed, and the development project then had 0 auth users and 0 profile rows.
- Live RLS checks passed on 22 December 2026: signed-out access was denied; an owner could manage only their own profile; another user's profile stayed inaccessible. Password-reset completion remains on hold.
- Shared auth controls currently live in the mobile app. `packages/ui` still holds brand tokens and approved artwork.
- The web app remains a secondary placeholder.

## 6. Spec verification

After implementation, review the finished code against:

- [unspent_AUTHENTICATION_DOMAIN.md](unspent_AUTHENTICATION_DOMAIN.md)
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) sections 5.1 and 7
- [unspent_BRAND_GUIDELINES.md](unspent_BRAND_GUIDELINES.md) approved identity decisions
- RSD data-access, RLS, testing and accessibility constraints

Record any deviation. Implement the recorded `US-D11` behaviour. Do not invent remaining open rules.

## 7. Execution rule

Execute one task or sub-task at a time after approval. Do not start section 3 while section 2 remains incomplete.
