# Release record: 1.0.0-rc.1

**Version:** v1.0.2
**Date:** 2027-01-01
**Status:** Published as a release candidate on 2027-01-01
**Covers:** release baseline, data accuracy, defects, known issues, acceptance checks, publishing and the release checklist

## 1. Baseline

| | |
|---|---|
| Version | 1.0.0-rc.1, in `package.json` |
| Source | `980e291d9454f7d241df8aa912c7953f04e876db`, tagged `v1.0.0-rc.1`. The commit before the release is `e79186e81b034674f582964dd8bb68142ddbfddd` |
| Rules | `PH-2027.01-r3`, for 2027, checked 31 December 2026 |
| Packages | Fixed by `package-lock.json`. Install with `npm ci` |
| Node | 24 on GitHub and here (24.16.0). The tools also accept 22.13 and later in version 22 |
| Settings, keys, database, migrations, backups | None. The app has no server and stores nothing |
| Host | GitHub Pages, from the files that passed the tests |
| Browsers tested | Chromium, Firefox and WebKit on a computer, and Pixel 7 and iPhone 14 profiles |

To rebuild it: check out the commit, run `npm ci`, then `npx playwright install` once, then `npm run check`. On a busy computer the browser tests need more time: see `CONTRIBUTING.md`.

## 2. Is what people see right?

There is no database, so this follows each number from the form to every place it appears.

| Check | Result |
|---|---|
| Form to engine to screen | 150 random pairs of jobs, every kind of work: the breakdown, hourly pay, yearly total and slider text matched the engine |
| Headline against the table | ₱1 apart in 35 of 150, from rounding. Fixed |
| Table rows against their totals | Add up, within 1 centavo for the month |
| Suggested pay | A reviewer compared 41,083 cases with a peso-by-peso search: no mismatch, on `e79186e` |
| Zero, empty and not used | Zero is a value. An empty box is an error that removes the answer. A field that does not apply shows "Not used" or "None" |
| Save, open, undo | Values come back the same. 17 bad files, including one of 5 MB, changed nothing |
| Copy and share | The copied text matched the screen. A blocked copy says so |
| Reload | Entries go away on purpose. Language and colors stay, in the address |
| Delete and restore | Removing an own item cannot be undone, but it is one line to type again. Reset warns first. Opening a file can be undone |

## 3. Defects from the release audit

None was critical (P0) or high (P1).

| # | Level | Defect | Test |
|---|---|---|---|
| 1 | P2 | The printed answer overlapped the note below it | Browser |
| 2 | P2 | A message could ask for slightly less pay, at an SSS step | Unit |
| 3 | P2 | One slow test failed on a clean copy, which would block a publish | Unit |
| 4 | P2 | No written way to go back to an earlier version | Written in `CONTRIBUTING.md` |
| 5 | P3 | Headline and table ₱1 apart | Unit |
| 6 | P3 | "File saved" was shown even when the browser refused | Browser |
| 7 | P3 | Messages about a file stayed after the numbers changed | Browser |
| 8 | P3 | The shared summary did not say that a job loses money | Unit |
| 9 | P3 | "Try" could set pay that the slider could not show | Browser |
| 10 | P3 | A signing bonus restarted the sliders | Browser |
| 11 | P3 | Opening a file threw away an edited message | Browser |
| 12 | P3 | Back could drop the chosen language and colors | Browser |
| 13 | P3 | Wrong help for hybrid work with one workday, and for too much leave | Unit, for the first |
| 14 | P3 | A saved file with a number typed far too long could not be opened | Unit |
| 15 | P3 | Wrong workdays hid 13th month pay for monthly jobs | Browser |
| 16 | P3 | The summary could show an endless percentage | Unit |
| 17 | P3 | License notices were missing from the published app | Checked in the build |
| 18 | P3 | Version, Node range and several documents were out of date | Read |

Numbers 1 to 18 are fixed.

**Final review.** Two more reviewers, one for the code and one for the documents, then checked the release itself. They did not use the app. Scripts left by an earlier reviewer, who got stuck and was stopped, were read and run: 8,000 random pairs of jobs and 22 slider setups.

| Finding | Fix |
|---|---|
| The fix for number 5 was still ₱1 off for negative amounts ending in 50 centavos | Rounded the same way as the amounts shown, with a test |
| A file message came back when the same numbers came back | Cleared for good, with a test |
| Older files with a number typed far too long still did not open | They open now, with a test |
| Reset, Forward and some accessibility scans were not tested | Tests added |
| The rebuild steps left out installing the browsers | Added |
| Several documents claimed slightly too much, or disagreed | Corrected |

## 4. Known issues

| ID | Level | Issue | What people can do |
|---|---|---|---|
| KI-1 | P3 | Clearing any box puts the pay and day sliders back to the offer | Finish typing first, then move the sliders |
| KI-2 | P3 | The page scrolls sideways by up to 36 pixels when every box is near its highest limit, on small screens or with 200% text | Nothing is hidden. Unlikely with real numbers |
| KI-3 | P3 | One ray of Sulit covers part of the lanyard in the tired picture | Looks only |
| KI-4 | P3 | On a slow phone the answer takes about 0.3 seconds to follow an edit | Nothing. Typing is not lost |

Limits that are not defects are in the [README](../README.md) and the [QA record](README.md).

## 5. Security and privacy

| Check | Result |
|---|---|
| Keys, private keys, personal paths or phone numbers, in every file and all 35 commits | None found |
| Package audit | 0 known vulnerabilities |
| Injected text, from boxes, items and files | Shown as plain text. Nothing ran |
| Connections, cookies, storage | None. The page's policy blocks connections, on the live site too |
| Publishing | Steps pinned to exact versions. Only the publish job can write, and only to Pages |
| Package licenses | MIT and OFL in the app. Notices are in `third-party-licenses.txt` |

Compared with OWASP's list of common risks, most do not apply without a server or accounts. No outside security test has been done.

## 6. Acceptance checks

Automated or done by a reviewer. **No job seeker or stakeholder has done these**, so they are not user acceptance.

| Scenario | Requirement | Expected | Result |
|---|---|---|---|
| First visit | R1, R5 | An example with an answer, not an empty page | Passed |
| Compare every kind and place of work | R2, R3 | An answer for all 15 pairs, on both sides | Passed |
| Make and fix a mistake | R9 | The answer goes, the field is named, and other values stay | Passed |
| Add 10 items, try an eleventh, remove all | R2c | The eleventh is refused with a reason | Passed |
| Try and use other terms | R7, R8 | The offer takes the same figures | Passed, with KI-1 |
| Write, edit and copy a message, both languages | R17 | Never worse terms, and never current pay | Passed |
| Share without amounts | R10 | No pesos until asked | Passed |
| Print | R11 | One readable page | Passed in Chromium. Not tried on paper |
| Save, open, undo, bad file | R14 | Same values back, or no change | Passed |
| Keyboard only | R13 | Everything reachable, no trap, focus visible | Passed |
| 320 px, phone sideways, 1920 px, 200% text | R13 | No sideways scroll | Passed, with KI-2 |
| Offline after loading | R12 | Still works | Passed |
| Screen reader, real phones, Windows contrast themes | R13 | Can finish a comparison | **Not done** |
| Ten job seekers | All | 8 of 10 finish without help | **Not done** |

Sign-in, roles, search, databases, servers and AI: not applicable. The app has none.

## 7. Speed

Measured five times on the version that was live before this one (`e79186e`), as a phone with a slow 4G connection and a processor slowed four times. This version adds no screen, picture or package to it.

| Measure | Middle result | Usual guide |
|---|---|---|
| Main content appears | 2.5 seconds | 2.5 seconds or less |
| Page moves while loading | 0.026 | 0.1 or less |
| Answer changes after an edit | 0.3 seconds | 0.2 seconds or less |
| Download, first visit | 363 kB, mostly fonts | None |

The edit is a little slow on that kind of phone, and is KI-4. These are one computer's readings, not real phones.

## 8. Publishing and going back

1. The owner says yes. Commit, then push `main`.
2. GitHub runs all checks and publishes only if they pass. This takes a few minutes.
3. Open the live app, change a number in each job, and switch to Filipino and dark.
4. Tag the commit `v1.0.0-rc.1`.

**Done on 2027-01-01.** GitHub's run 12 passed, and all 14 live files were identical to the tested build. The live app worked in English and Filipino, with no errors. Dark was not tried on the live app. The browser tests cover it on the same build.

**Going back:** `CONTRIBUTING.md` has the steps. No data can be lost, because none is kept. Files saved by this version open in the one before it.

**Watching it:** GitHub emails the owner when a check fails. Nothing watches the live page or its visitors, on purpose. Check it by hand after each publish and in the January rate check.

## 9. Checklist

| Criterion | Met? |
|---|---|
| Scope written down and locked | Yes |
| Features and important steps checked | Yes |
| Critical and high defects, security and wrong numbers | None open |
| All automated tests pass | Yes. Unit tests, lint, types, formatting and build on a clean copy. Browser tests on the same build. All passed again on GitHub |
| Can be rebuilt, published and undone from what is written here | Yes. Going back has not been rehearsed on the live app |
| Accessibility checked | Partly. Automated and keyboard only |
| Documents match the app | Yes |
| Independent review of this release | Done, by two reviewers with no part in the work. No critical, high or blocking defect |
| Rates confirmed by a payroll professional | **No** |
| Owner's approval | Yes, to publish it as a release candidate, on 2027-01-01. 1.0.0 needs its own yes |

Because the outside reviews are open, this is a release candidate and not 1.0.0.

## Standards

Guides, not certifications: ISO 9001 8.6 (release) and 8.7 (defects), ISO 27001 A.8.29 (testing) and A.8.32 (changes), WCAG 2.2, OWASP. The record can be written without approval, from real results. The release cannot. **Would need rework before an audit:** a second person who approves each change (SOC 2 CC8.1), a rehearsal of going back, and a payroll professional's sign-off (ISO 9001 8.3.4). DPTM: nothing personal is collected, so there is little to show, but the owner has not reviewed the host's own logging.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.0.2 | 2027-01-01 | Links go through the document index, so a new version of one document no longer changes the others |
| v1.0.1 | 2027-01-01 | Records the owner's approval, the publish and the tag |
| v1.0.0 | 2026-12-31 | First version |
