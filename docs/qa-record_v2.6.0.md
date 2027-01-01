# QA record

**Version:** v2.6.0
**Date:** 2027-01-01
**Build tested:** 1.0.0-rc.2, which adds search and shared links (R18) to 1.0.0-rc.1, rule set `PH-2027.01-r3`

## Results

| Check | Result |
|---|---|
| Unit tests | 223 of 223 passed. They include the README scenarios, the links between documents and the README contents list |
| Browser tests | 155 of 155 passed: 31 tests on Chromium, Firefox, WebKit, and Pixel 7 and iPhone 14 profiles, at the same kind of address GitHub Pages uses. See the note below |
| Types, lint, formatting, package audit | No problems. Lint now stops calculations from depending on screens |
| Accessibility scan (axe, WCAG 2.2 A, AA and AAA rules, and best practice) | No violations on the main page, each kind of work, the error state, each dialog, the dark theme and the page shown before the app starts |
| Contrast | A test checks each text color pair in `tokens.css` for 7:1, in both themes, except turned-off buttons |
| Width and text size | No sideways scrolling at 320 px, at 200% text, or both together, with the values tested. KI-2 in the release record is the exception. Amounts grow with the text |
| Print | One A4 page (Chromium) |
| Privacy | Script connections blocked in the built page. Nothing in storage or cookies, including after changing language or colors |

**Note on time limits:** on a busy computer, some WebKit and Firefox tests went past the 30-second limit, and one page did not load. The full runs passed with a 120-second limit, including the one for this version. CI keeps the 30-second limit.

**Publishing:** the first publish ran on 2026-12-31. The live files were identical to the tested build, and the live app was tried in both languages.

**1.0.0-rc.1:** commit `980e291` passed all checks on GitHub (run 12) and went live on 2027-01-01. All 14 live files were identical to the tested build. The live app was tried at desktop size in English and at iPhone size in Filipino, with no errors, cookies or stored data.

## Search and shared links (1.0.0-rc.2)

The page file now has a title, a description, tags for shared links and a short explanation. The app replaces the explanation when it starts.

| On a simulated slow phone, middle of five | 1.0.0-rc.1 | 1.0.0-rc.2 |
|---|---|---|
| First words appear | 2.0 seconds | 0.6 seconds |
| Page moves while loading | 0.026 | 0 |

Both were measured on the same computer. The calculator itself does not start sooner.

A reviewer with no part in the change found no critical or high defect. It found that the first page printed blank without scripts, a missing changelog entry, a weak test and smaller points. Those are fixed, and the reviewer rechecked them. After that, one spacing rule for the page without scripts changed, and the tests for that page passed again.

**Left as they are:** search lists only the English page, and someone who chose Filipino may see English for a moment while the app loads. P-4 in the roadmap would solve both. Google also does not use the short explanation, because the app removes it.

**Not checked:** how Google lists the page, and how each chat app shows the picture. Both need the live page.

## Release audit

1.0.0-rc.1 was reviewed twice. First, two reviewers with no part in the build checked commit `e79186e`: one used the app, the other read the code, history, packages and documents. Neither found a critical or high defect. The [release record](README.md) lists every defect, its fix and its test, and what a second pair of reviewers found in the fixes.

The app was also compared with its engine on 150 random pairs of jobs. The breakdown and hourly figures matched every time. The headline was ₱1 off in 35 of them, from rounding, and that is fixed.

One earlier test took about 5 seconds, which is the time limit, and failed on a clean copy. It now takes under a second and still fails when the old fault is put back.

## Correction after the first publish

**Problem.** The suggested matching pay could be up to about ₱15 a day too high for daily-paid work of five days a month or fewer. For two days a month, the app could suggest ₱756 where ₱748 was enough. An independent review of a document about the project found it. The earlier random checks did not, because they rarely reached such low monthly pay.

**Cause.** The search split pay only where the SSS salary credit goes up. Take-home pay also falls where the Pag-IBIG rate goes from 1% to 2%, above ₱1,500 a month.

**Fix.** The search now splits there too. No contribution, tax or take-home amount changed.

**Checks.** The new tests failed before the fix and pass after it. A reviewer who did not write the fix compared 41,083 cases with a peso-by-peso search and found no mismatch. The old code was wrong in 772 of them. The reviewer also looked for other points where take-home pay falls and found none.

## Independent review

This section is about the first published version. The matching-pay check in it missed the problem above.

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

**Message feature, scope and yearly check**

| Finding | Fix |
|---|---|
| The first message shown could ask for terms that leave the person worse off, such as ₱100 more for a fully onsite week | A message uses the slider terms only when each hour earns more than in the offer. Unit and browser tests cover it |
| A choice made earlier hid the terms just tried | Moving a slider clears the earlier choice |
| "Undo my changes" lost the keyboard's place | It moves to the message |
| The yearly check missed text that holds rates | Added, with the documents to update |

One item was left on purpose: if two offers have exactly the same pay and days, a message edited for the first comes back for the second. The person sees it before copying.

**Repository and README**

A third reviewer checked these and worked out the README scenarios again by hand. All matched.

| Finding | Fix |
|---|---|
| One word list still depended on a screen file, against the new rule | The link is removed |
| The README did not say which freelance tax option it uses, or that some rates are our own reading | Added to the scenario and the limits |
| It gave a detail about a study that its linked abstract does not show | Removed |
| The scenario test could miss swapped columns | It checks each job's own column, and the pay |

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
| An independent fluent Filipino speaker | The owner read all 336 phrases and approved them on 2026-12-31. Six phrases changed after that, and the owner approved those on 2027-01-01: the message after saving, hybrid with one workday, too much leave, and three about a job that costs more than it pays. No independent fluent speaker has checked them |
| A real screen reader, real Windows contrast themes, more real phones | Automated scans miss real problems. WCAG 2.2 AAA is the target and is **not** claimed |
| Workers of each kind using it | The pilot has not been run |
| PhilHealth advisory 2025-0002, DOLE advisory 21-26, and the 2027 budget for PERA | Could not be read or confirmed |

## Standards

ISO 9001:2015 7.5 and 8.3.4, and WCAG 2.2, were used as references. This record can be written without approval because it reports real results. **Would need rework before an audit:** no person other than the owner has approved the change (SOC 2 CC8.1, ISO 27001 A.8.32).

## Changelog

| Version | Date | Change |
|---|---|---|
| v2.6.0 | 2027-01-01 | Records the tests and review of search and shared links for 1.0.0-rc.2 |
| v2.5.2 | 2027-01-01 | Records the owner's approval of the six changed Filipino phrases. Links go through the document index, so a new version of one document no longer changes the others |
| v2.5.1 | 2027-01-01 | Records GitHub's tests and the check of the live app for 1.0.0-rc.1 |
| v2.5.0 | 2026-12-31 | Records the release audit, its fixes and the tests for 1.0.0-rc.1 |
| v2.4.0 | 2026-12-31 | Records the matching-pay correction, its tests and its review |
| v2.3.0 | 2026-12-31 | Records the reorganized repository, its review and the owner's approval of the Filipino |
| v2.2.0 | 2026-12-31 | Records the message feature, its review and the first publish |
| v2.1.0 | 2026-12-31 | Records the tests at the GitHub Pages address and the publishing setup |
| v2.0.0 | 2026-12-31 | Records the redesign, the new kinds of work and both new reviews |
| v1.2.0 | 2026-12-31 | Records the minimum-wage exemption check and the latest test totals |
| v1.1.0 | 2026-12-31 | Adds the payroll review pack check and the minimum-wage correction |
| v1.0.0 | 2026-12-31 | First version |
