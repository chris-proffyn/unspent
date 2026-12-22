# Unspent Encouragement Access Paths

**Version:** 0.1  
**Date:** 22 December 2026  
**Status:** Documents the allowed and denied access paths for the implemented encouragement domain. V1 encouragement uses shared example content and does not store user-owned encouragement state.

## 1. Sources

- [unspent_ENCOURAGEMENT_DOMAIN.md](unspent_ENCOURAGEMENT_DOMAIN.md) sections 5 and 8
- [unspent_PRODUCT_REQUIREMENTS.md](unspent_PRODUCT_REQUIREMENTS.md) `US-F60`, `US-F61`, `US-D08`

## 2. Identity

- Example content is shared and is not user-owned.
- Client apps use the public anon key only. Service-role keys must not be used in client code.
- No user-owned encouragement table was required for V1.
- Immediate account deletion does not need to remove shared examples.

## 3. Allowed paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Signed-in user | Read illustrative examples | `packages/data` encouragement helpers | Nine labelled examples returned |
| Signed-in user | See reinforcement after recording | Recording confirmation copy from `packages/data` | Amount acknowledged without claiming money has moved |

## 4. Denied paths

| Actor | Action | Path | Expected result |
|---|---|---|---|
| Client app | Direct Supabase call from UI | UI importing `@supabase/supabase-js` | Not permitted |
| Client app | Write shared example content | Client insert or update of shared examples | Not permitted |
| Client app | Service-role access | Reading or logging a service-role key | Not permitted |

## 5. Enforcement

- Shared examples live in `packages/data`. Client apps cannot write them.
- V1 does not include challenges or personalised insights.
- UI code must call `packages/data`, not Supabase directly.

## 6. Verification status

- Jest tests cover the nine labelled examples and reinforcement copy.
- Live checks on 22 December 2026: a signed-in user saw the nine examples labelled as examples, and recording KitKat 2 Finger showed `£0.75 recorded. Nice work! This is not money held by Unspent.`

## 7. Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 22 December 2026 | Documented the allowed and denied access paths for the implemented encouragement domain. |
