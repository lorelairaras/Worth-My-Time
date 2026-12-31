# QA record

**Version:** v2.1.0
**Date:** 2026-12-31
**Build tested:** the redesign, set up for GitHub Pages, rule set `PH-2027.01-r3`

## Results

| Check | Result |
|---|---|
| Unit tests | 180 of 180 passed |
| Browser tests | 115 of 115 passed: 23 tests on Chromium, Firefox, WebKit, and Pixel 7 and iPhone 14 profiles, at the same kind of address GitHub Pages uses. See the note below |
| Types, lint, formatting, package audit | No problems |
| Accessibility scan (axe, WCAG 2.2 A, AA and AAA rules, and best practice) | No violations on the main page, each kind of work, the error state, the dialogs and both themes |
| Contrast | A test checks each text color pair in `tokens.css` for 7:1, in both themes |
| Width and text size | No sideways scrolling at 320 px, at 200% text, or both together. Amounts grow with the text |
| Print | One A4 page (Chromium) |
| Privacy | Script connections blocked in the built page. Nothing in storage or cookies, including after changing language or colors |

**Note on time limits:** two earlier runs on a busy computer had 4 and then 5 failures. All were WebKit tests that passed the 30-second limit. One of them also failed at the old address, so the new address was not the cause. The full run then passed with a 120-second limit. CI keeps the 30-second limit.

**Not tested:** publishing itself. It can only run on GitHub, after the owner turns it on.

## Independent review

Two reviewers with no part in the build checked it, then rechecked the fixes.

**Pay and code**

- 50,000 random offers of every kind against its own calculator: the largest difference was ₱0.18 a year, from rounding.
- 3,000 random pairs, then 591 more after the fixes, against a peso-by-peso search: no mismatch in the suggested pay.
- Cases 14 to 20 in review pack 2 match.

| Finding | Fix |
|---|---|
| Raising a minimum-wage offer could bring back a hidden allowance, so the applied offer differed from the one shown | Hidden taxed amounts are cleared. A browser test compares both |
| Night pay was too low when the workday included a break | Counted against 8 paid hours |
| A file with a missing part kept what was on the screen | Missing parts take their starting value |
| Opening a file replaced everything without a way back | Undo, until the next change |
| Two equal jobs could count as unequal by a tiny decimal error, caused by an earlier fix | A tiny allowance, with a test |

**Accessibility, wording and design**

| Finding | Fix |
|---|---|
| Undo lost the keyboard's place | It moves to the pay slider |
| Choosing Minimum wage hid the answer and suggested the wrong choice | The box is marked at once and says what to enter |
| Two Filipino privacy lines could be read as "hide" | Reworded |
| New items counted as cash by default | They start as not cash |
| Monthly and hourly figures count different things | A note under the figures says so |
| Amounts stayed small when text was enlarged on a phone | Each job gets its own line and amounts grow |

The last recheck found no remaining problem. It read the final fixes in the code, and the browser tests ran on them. One cosmetic item stays: in the tired pose, a ray covers part of the lanyard.

## Not tested

| Gap | Why it matters |
|---|---|
| A payroll professional's review | Rates and method have only been checked by document research. The new kinds of work add more to confirm |
| A fluent Filipino speaker | The translation was checked by software agents only |
| A real screen reader, real Windows contrast themes, more real phones | Automated scans miss real problems. WCAG 2.2 AAA is the target and is **not** claimed |
| Workers of each kind using it | The pilot has not been run |
| PhilHealth advisory 2025-0002, DOLE advisory 21-26, and the 2027 budget for PERA | Could not be read or confirmed |

## Standards

ISO 9001:2015 7.5 and 8.3.4, and WCAG 2.2, were used as references. This record can be written without approval because it reports real results. **Would need rework before an audit:** no person other than the owner has approved the change (SOC 2 CC8.1, ISO 27001 A.8.32).

## Changelog

| Version | Date | Change |
|---|---|---|
| v2.1.0 | 2026-12-31 | Records the tests at the GitHub Pages address and the publishing setup |
| v2.0.0 | 2026-12-31 | Records the redesign, the new kinds of work and both new reviews |
| v1.2.0 | 2026-12-31 | Records the minimum-wage exemption check and the latest test totals |
| v1.1.0 | 2026-12-31 | Adds the payroll review pack check and the minimum-wage correction |
| v1.0.0 | 2026-12-31 | First version |
