# Release scope and feature inventory

**Version:** v1.1.0
**Date:** 2027-01-01
**Release:** 1.0.0-rc.2
**Covers:** feature inventory, release scope, feature freeze and scope decisions

The [product specification](README.md) says what each requirement means. This file says what is in the release, how each part was checked and what may still change.

## What the app does not have

No server, database, accounts, user roles, background jobs or AI. It is one page of static files, with no outside service. So it has no API, sign-in, migrations or permissions to check. What people type lives in the browser tab only.

## Features

Every feature is for an adult comparing a current job with one offer. All are on the one page, and none needs a permission.

| ID | Feature | Class | Code | Tests | Status |
|---|---|---|---|---|---|
| R1 | Two offers in one form | Core | `ui/offers` | Browser | Verified |
| R2 | Five kinds of work | Core | `engine/payroll.ts`, `form` | Unit, browser | Verified. Rates not confirmed by a payroll professional |
| R2a | Minimum-wage pay | Core | `engine`, `form` | Unit, browser | As R2 |
| R2b | Optional pay and benefits | Supporting | `form/fields.ts` | Unit, browser | As R2 |
| R2c | Items people add: create, change, remove | Supporting | `ui/offers/OwnItems.tsx` | Unit, browser | Verified |
| R3 | Remote, hybrid and onsite | Core | `engine/estimate.ts` | Unit, browser | Verified |
| R4 | Take-home pay | Core | `engine/payroll.ts` | Unit | As R2 |
| R5 | Answer in a sentence | Core | `ui/words.ts` | Unit, browser | Verified |
| R6 | Month blocks | Core | `ui/answer/MonthBlocks.tsx` | Browser | Verified |
| R7 | Matching terms | Core | `engine/solve.ts` | Unit, browser | Verified |
| R8 | Try other terms | Core | `ui/terms` | Browser | Verified, with KI-1 |
| R9 | Recover from mistakes | Core | `form/validate.ts` | Unit, browser | Verified |
| R10 | Share a summary | Supporting | `ui/answer/ShareSummary.tsx` | Unit, browser | Verified |
| R11 | Print | Supporting | `ui/styles/print.css` | Browser | Verified in Chromium. No printer was used |
| R12 | Privacy | Core | `vite.config.ts` | Browser | Verified |
| R13 | Accessibility | Core | All of `ui` | Browser, unit | Automated checks only. No person has tried a screen reader |
| R14 | Save, open and undo a file | Supporting | `form/file.ts`, `ui/offers/FileActions.tsx` | Unit, browser | Verified |
| R15 | English and Filipino | Core | `text` | Unit, browser | Verified. No independent fluent speaker has checked it |
| R16 | Light and dark | Supporting | `ui/settings.ts` | Unit, browser | Verified |
| R17 | Write a message | Supporting | `ui/terms/messages.ts` | Unit, browser | Verified |
| R18 | Search and shared links | Supporting | `first-page.ts`, `public/preview.png` | Unit, browser | Verified here. Not yet seen in Google or a chat app |
| | "How it works", reset with a warning | Supporting | `ui/HowItWorks.tsx`, `ui/offers/ConfirmReset.tsx` | Browser | Verified |

Known issues such as KI-1 are in the [release record](README.md). Nothing is experimental, deprecated or removed. Deferred ideas are in the [roadmap](README.md).

## Feature freeze

In force since 2026-12-31, when the owner closed the scope.

**Allowed:** fixing mistakes, security, accessibility, wrong numbers, unclear or untrue wording, changes in the law, and what a payroll professional asks for in rules already covered.

**Not allowed:** new features, new screens, redesigns, new outside services, and package upgrades that fix nothing.

**Exceptions.** The owner decides. Write the request in the [roadmap](README.md), then record the decision below, in a new version of this file, before any code changes. A security fix does not wait.

## Decisions

| Date | Decision | By | Why |
|---|---|---|---|
| 2026-12-31 | Release early, before the outside reviews | Owner | The app says plainly that no payroll professional has reviewed it |
| 2026-12-31 | R1 to R17 are the whole 2026 scope | Owner | To finish well before adding more |
| 2026-12-31 | Fix the 18 defects from the release audit during the freeze | Allowed by the freeze | Each one is a mistake in something already in scope |
| 2026-12-31 | Leave four small defects as known issues, KI-1 to KI-4 | **Proposed. The owner can overrule** | Fixing them means changing how sliders keep their place, the phone layout everyone sees, a picture, or how the answer is worked out |
| 2026-12-31 | Call it 1.0.0-rc.1, not 1.0.0 | Owner, by approving the publish on 2027-01-01 | The outside reviews are still open |
| 2027-01-01 | Allow R18, search and shared links, during the freeze | Owner | So that job seekers can find the app |
| 2027-01-01 | Search lists only the English page | **Proposed. The owner can overrule** | A Filipino page needs new wording and approval: P-4 in the roadmap |

## Standards

Guides, not certifications: ISO 9001 8.3.3 to 8.3.6 (design inputs, checks and changes) and ISO 27001 A.8.32 (change management). The inventory can be written without approval, from real results. The decisions cannot. **Would need rework before an audit:** one person approves every change.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.1.0 | 2027-01-01 | Adds R18 and the owner's decision to allow it during the freeze |
| v1.0.2 | 2027-01-01 | Links go through the document index, so a new version of one document no longer changes the others. No change to the scope |
| v1.0.1 | 2027-01-01 | Records the owner's yes to publish the release candidate. Updates links. No change to the scope |
| v1.0.0 | 2026-12-31 | First version |
