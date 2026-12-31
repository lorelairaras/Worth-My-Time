# QA record

**Version:** v1.2.0
**Date:** 2026-12-31
**Build tested:** 0.1.0, rule set `PH-2027.01-r2`

## Results

| Check | Result |
|---|---|
| Unit tests | 68 of 68 passed |
| Browser tests | 85 of 85 passed: 17 tests on Chromium, Firefox, WebKit, and Pixel 7 and iPhone 14 profiles |
| Types, lint, formatting | No problems |
| Accessibility scan (axe, WCAG 2.2 A and AA rules) | No violations on the main page, the error state and both text dialogs |
| Width and text size | No sideways scrolling at 320 px with the largest values, or with 200% text |
| Print | One A4 page with the inputs, the answer, the breakdown and the assumptions (Chromium) |
| Privacy | Script connections blocked in the built page. Nothing in storage or cookies |

## Independent review

A separate reviewer with no part in the build read all the code and recalculated the results.

- 200,000 random offers against its own calculation: the largest difference was ₱0.06 a year, from rounding.
- 250 random pairs against an exhaustive search: no mismatch in the matching salary (searched to ₱200,000) or onsite days.
- First pass: 7 medium and 11 low findings, none high.
- Second pass: four were only partly fixed, and the fixes had added three new defects. The worst let the salary slider and its text disagree.
- Third pass: all confirmed fixed except one unfinished sentence, corrected afterwards.
- The reviewer worked from the code and calculations. It used no browser or screen reader, so focus, slider and print behaviour rest on the browser tests.

| Finding | Fix |
|---|---|
| When both jobs lost money, longer travel looked like better hourly pay | The answer says which job costs more than it pays, and does not compare hours |
| "Either of these" appeared when one or neither would work | The wording follows how many options really match |
| "Already pays this or more" could contradict the answer near an SSS step | Shown only when the offer does match; otherwise the step is explained |
| The app overstated how the rates were checked | SSS and Pag-IBIG documents were read. The app names the two that were not |
| Slider results were read aloud on every step | Removed. The slider itself says the hourly pay |
| Screen readers did not hear units | Added |
| Links could sit under the fixed heading in "How it works" | Scrolling now leaves room for it |

Found by the browser tests before the review: slider labels named the number beside them instead of the slider, and Safari lost keyboard focus when a dialog closed. Both are fixed.

## Payroll review pack check

Ten cases worked out by separate code match the app exactly. A second reviewer, new to the project, recalculated the first draft of those cases and found no wrong figure. It did find a false statement that the first review had missed: the app and the register said minimum-wage earners always see zero tax. Above about ₱22,727 a month they do not. The app and the register now say so. The exemption was built afterwards; see below. After this correction, all 58 unit tests and 80 browser tests passed. The totals at the top are from the latest run.

## Minimum-wage exemption check

A new reviewer checked the change that added the exemption.

- 300,000 random offers, about half minimum wage: no difference from its own calculation.
- 6,000 pairs against an exhaustive search: no mismatch in the suggested salary.
- Ordinary offers give the same results as before the change.
- Two medium and six low findings, none in the calculations. They covered wording, one slider that could get stuck, a missing test and a link. All were fixed. The reviewer confirmed the fixes from the code, a model of the slider and the unit tests, not in a browser.

## Not tested

| Gap | Why it matters |
|---|---|
| A payroll professional's review | The rates and method have only been checked by document research |
| PhilHealth advisory 2025-0002 and DOLE advisory 21-26 | Neither could be read on 31 December 2026 |
| A real screen reader, a real iPhone or Android phone | Automated scans and device profiles miss real problems. WCAG 2.2 AA is not claimed |
| Job seekers using it | The pilot in the specification has not been run |
| Print in Safari and Firefox as an actual PDF | Only the print layout was checked there |

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.2.0 | 2026-12-31 | Records the minimum-wage exemption check and the latest test totals |
| v1.1.0 | 2026-12-31 | Adds the payroll review pack check and the minimum-wage correction. |
| v1.0.0 | 2026-12-31 | First version |
