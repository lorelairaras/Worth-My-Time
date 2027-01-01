# Roadmap and backlog

**Version:** v1.1.0
**Date:** 2027-01-01
**Status:** Nothing here is approved or promised, except the reviews that finish version 1.0.0

## Next: finish 1.0.0

No new features. These turn the release candidate into a release.

| ID | What | Who | Done when |
|---|---|---|---|
| N-1 | Confirm rates and method | A payroll professional | Both review packs are signed off, and any difference is fixed |
| N-2 | Try it with a screen reader and on a real iPhone and Android phone | A person who uses them | Someone finishes a comparison on each, and blockers are fixed |
| N-3 | Pilot with 10 job seekers | Owner | 8 of 10 finish without help and can explain the money and the time |
| N-4 | Check Filipino wording, including the strings changed in this release | An independent fluent speaker | Corrections are in |
| N-5 | Check the 2027 budget once it is signed | Owner, with the [yearly rate check](yearly-rate-check_v1.0.2.md) | PERA and government bonuses are confirmed or changed |

**Suggested version 1.1.0:** only what the pilot shows people need, plus T-1 and T-2. Decide after N-3, not before.

## Technical debt

| ID | Problem | Evidence | Size | Priority |
|---|---|---|---|---|
| T-1 | Clearing any box restarts the pay and day sliders (KI-1) | Reproduced in the release audit | Small. The slider values move up to `App` | Medium |
| T-2 | A few pixels of sideways scroll when every box is near its limit (KI-2) | Reproduced in the release audit | Small, but changes the phone layout | Low |
| T-3 | Browser tests can run out of time on a busy computer | QA record | Small | Low |
| T-4 | The host cannot stop other sites from showing the app inside their page | Specification, section 6 | A different host | Low, while there are no accounts |
| T-5 | The answer takes about 0.3 seconds to follow an edit on a slow phone (KI-4) | Release record, section 7 | Small to medium. Find the slow step first | Low |

## Proposed, not approved

| ID | Idea | Problem it would solve | Evidence so far | Size | Risk |
|---|---|---|---|---|---|
| P-1 | Graduated tax table for freelance work | The 8% option is not everyone's choice | None from users | Medium | More rules to confirm each year |
| P-2 | Overtime, holiday and hazard pay | Shift workers cannot enter all their pay | None from users | Large | Many rules, easy to get wrong |
| P-3 | Part of a year | Someone who changes jobs in June has a different tax result | None from users | Large | Harder to explain |
| P-4 | A Filipino page for search, with its own address | People who search in Filipino find only the English page | None from users | Small to medium | New Filipino wording needs approval |

Each needs evidence from the pilot, the owner's approval, sources in the rules register and worked test cases before any code.

## Research

| ID | Question | How | Status |
|---|---|---|---|
| S-1 | Does the app help people decide better? | The pilot, then possibly a formal study | Not started. No findings exist |
| S-2 | Do people understand that monthly money and hourly pay can disagree? | Asked in the pilot | Not started |

Results of research are recorded with the app version used, such as 1.0.0-rc.1.

## Ideas not taken up

Saving in the browser, advertising, donations, a job-quality score, accounts and a server. The [specification](README.md) gives the reason for each. Reopen one only if that reason no longer holds.

## How to choose

Wrong numbers and security first. Then accessibility, how many people it affects, how strong the evidence is, and last the effort.

## Standards

Guides, not certifications: ISO 9001 8.2 (requirements) and 10.3 (improvement). A draft can be written without approval. Only the owner approves an item.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.1.0 | 2027-01-01 | Adds a Filipino page for search as a proposal |
| v1.0.2 | 2027-01-01 | Links go through the document index, so a new version of one document no longer changes the others |
| v1.0.1 | 2027-01-01 | Updates a link. No other change |
| v1.0.0 | 2026-12-31 | First version |
