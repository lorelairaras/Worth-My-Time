# Worth My Time PH: product specification

**Version:** v1.1.0
**Date:** 2026-12-31
**Status:** Built to this specification; owner review pending
**Replaces:** the prototype plan dated 31 December 2026

## 1. The decision it supports

Should I take a job that pays more if it changes my commute, and what should I ask for?

The user is comparing a current job with one offer in the Philippines. They leave knowing three things: what they keep each month, what each hour earns once travel counts, and the salary or number of onsite days that would make the offer worth it.

## 2. Scope

| ID | Requirement | Acceptance |
|---|---|---|
| R1 | Compare two offers in one form | Both offers share each row label. Editing one never changes the other |
| R2 | Say who the estimate covers | Choosing government, freelance or daily-paid work replaces the result with an explanation |
| R2a | Minimum-wage pay | Choosing it removes income tax from basic pay. Any raise, in a suggestion or a slider, ends the exemption. Pay above ₱30,000 is refused |
| R3 | Remote, hybrid and onsite | Remote hides and ignores travel. Hybrid takes 1 to workdays minus 1 onsite days |
| R4 | Take-home pay | SSS, PhilHealth, Pag-IBIG, income tax, 13th month and other bonuses, in whole centavos |
| R5 | Answer in a sentence | Monthly cash and hourly pay appear together, including when they disagree |
| R6 | Show the month | One block per hour, one column per workday, travel in its own colour |
| R7 | Matching terms | First whole-peso salary, and most onsite days, that keep the current hourly pay |
| R8 | Try other terms | Salary and onsite-day sliders update a chart and can be copied into the offer |
| R9 | Recover from mistakes | A bad value removes the result, names the field and links to it. Other values stay |
| R10 | Share without exposing pay | The summary leaves out peso amounts unless the user adds them |
| R11 | Print or save as PDF | Both offers' inputs, the answer, the breakdown and the assumptions |
| R12 | Privacy | No account, storage, analytics or upload. No code sends anything, and the built page's security policy stops scripts from opening connections |
| R13 | Accessibility | WCAG 2.2 AA is the target. Keyboard use, 320 px width, 200% text, reduced motion |

### Not in this version

| Idea | Why it waits |
|---|---|
| Saved comparisons | Pay details stored on a shared device are a privacy risk. Add only if testers ask |
| Allowances | One allowance can count for tax and not for SSS or 13th month. Needs written examples first |
| Donations | Needs a payment provider and the owner's approval |
| Job-quality score | Weights invite false precision. The answer stays about money and time |
| Accounts, sync, database | Nothing here needs a server |
| Freelance, government, overtime, part-year | Each has its own rules. R2 says so on screen |

## 3. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| Extend the prototype's plain JavaScript | Smallest download, but the page is rebuilt from text on each keystroke, which fights focus and testing | No |
| React, TypeScript and Vite, static output | About 70 kB more to download; typed, testable, same tools as the owner's other apps | **Chosen** |
| Full stack with accounts and a database | Allows sync, but collects salaries for no feature in scope | No |

## 4. Architecture

```mermaid
flowchart LR
  F[Form text] --> V[validate.ts]
  V -->|problems| P[Named problems with links]
  V -->|clean offers| E[engine: payroll, estimate, solve]
  R[rules.ts, dated] --> E
  E --> A[Answer and month blocks]
  E --> N[Matching terms and sliders]
  E --> T[Breakdown, print, summary]
```

- `src/engine` has no interface code and no dependencies. Money is integer centavos; time is integer minutes.
- `src/form` turns text into offers. Nothing reaches the engine unchecked.
- `src/ui` draws. It does no payroll arithmetic.
- State lives in memory and is gone on reload.
- Output is static files with relative paths, so any static host works.

## 5. Design

**Idea:** time is the thing nobody sees in an offer letter, so the page draws it. Each workday is a column of hour blocks, and travel sits on top in mango. Move the onsite days and the mango disappears.

| Token | Value | Use |
|---|---|---|
| Ink | `#152440` | Text |
| Night | `#16284C` | The answer panel |
| Blue | `#3354DF`, `#9DB2FF` on Night | Current job |
| Teal | `#057A71`, `#5FDDC0` on Night | New offer |
| Mango | `#FFB81C` | Travel time only, always on Night |
| Rule | `#C9D2E3` | Row lines |

- **Type:** Archivo, one variable family. Its width axis gives sign-like condensed figures and normal-width reading text. It contains the ₱ glyph, which was checked in a browser.
- **Layout:** the form is one sheet with shared row labels, not two repeated cards. The answer fills the right side of the window to its edges. On phones the sheet keeps both columns, so the form is half the length of two stacked ones, and a bar at the bottom keeps the answer in view.
- **Changed from the prototype:** house and city drawings, rounded cards and DM Sans are gone. The blue, teal and navy remain.
- **Words:** plain, sentence case, no slogans.

## 6. Standards followed

References, not certifications. Nothing here has been audited.

| Document | Standard | Can it be generated without approval? |
|---|---|---|
| This specification | ISO 9001 8.3, ISO 27001 A.8.25 | Draft yes; owner approves |
| Rules register | ISO 9001 7.5 and 8.5.6 | No; a payroll reviewer confirms |
| QA record | ISO 9001 7.5, WCAG 2.2 | Yes, from real results |
| Privacy statement in the app | DPTM, ISO 27001 A.5.34 | Draft yes; owner approves |

### Would need rework before an audit

| Standard | Gap |
|---|---|
| SOC 2 CC8.1, ISO 27001 A.8.32 | One person owns the repository, so nobody else approves a change |
| ISO 9001 8.3.4 | Rates have no sign-off from a payroll professional |
| ISO 27001 A.5.23 | No host has been chosen, so host logging and headers are not reviewed |
| DPTM | The app holds no personal data. Saved comparisons or donations would need a retention rule and a consent step first |

## 7. Before a public launch

1. A Philippine payroll reviewer checks at least 10 cases against the engine.
2. Someone uses it with a screen reader and on a real iPhone and Android phone.
3. Ten job seekers compare two made-up offers. The target is 8 who finish without help and can explain both the money and the time.
4. The owner chooses the host and address.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.1.0 | 2026-12-31 | Adds minimum-wage pay (R2a) |
| v1.0.1 | 2026-12-31 | R12 states exactly what the security policy does |
| v1.0.0 | 2026-12-31 | First version. Replaces the prototype plan with a tested scope, new layout and new stack |
