# Yearly rate check

**Version:** v1.0.2
**Date:** 2026-12-31
**Applies to:** rule set `PH-2027.01-r3` and later
**Status:** Draft. The owner approves the process; a payroll professional confirms each year's rates

The scope is locked, but pay rules are set by law and change without us. This list says what to check, when, and what to change. The [rules register](rules-register_v1.2.0.md) holds the current figures and how each was checked.

## 2027: what is known on 31 December 2026

No published change was found that alters a figure in the app. The items marked "news" or "guides" come from searches, not from the official document.

| Item | Status | Based on | Check |
|---|---|---|---|
| 2027 budget: PERA, government bonuses, cash gift, incentive | Approved by Congress on 23 December 2026. [Signing planned for 4 January](https://tribune.net.ph/2026/12/28/palace-marcos-reviewing-gaa-2027). Our searches did not show whether PERA changes | News | **First, when signed.** The app says the budget is not signed, which stops being true |
| Productivity incentive for government workers | The 2026 circular covers 2026 | Official circular | When a 2027 circular is issued, usually late in the year |
| Minimum wage | A further Metro Manila rise, to ₱780 a day, is possible from January 2027 | News | January. The app takes the user's own wage, so only the ₱30,000 limit matters. ₱780 stays under it |
| SSS | 5% employee share. The law's last step was 2025 | Law and circular | January |
| PhilHealth | 2.5% employee share. No 2027 schedule was found. [A bill to lower it was reported](https://taxcalculator.com.ph/guides/philhealth-contribution-table-2027) | Guides | January. The advisory itself has never been read |
| Pag-IBIG | 2%, up to ₱200. No change reported | Guides | January |
| Tax-free limit on bonuses, ₱90,000 | [Bills to raise it were reported](https://thephilippinesweb.com/christmas-bonus-13th-month-tax-exemption-2026/), none as law | Guides | January, and before bonuses in May and November |
| Income tax table | In force since January 2023, with no end date | Law | January |
| GSIS, night pay, rice allowance limit, 8% freelance tax | No change found, but these were not searched for separately | Register | January |
| SSS pension increase, 1 September 2027 | Pensions only. Contributions stay the same | Official circular | Nothing to change |

## Every year

| When | What to do |
|---|---|
| First two weeks of January | Go through the whole list below |
| When the national budget is signed | Check PERA, government bonuses, cash gift and incentive |
| When a regional wage order takes effect | Check that the highest monthly minimum is still under ₱30,000 |
| November | Read the labour department's new 13th month notice and replace its link |
| When an agency or a new law changes a rate | Check that rule at once, and do not wait for January |

## What to check

| Rule | Where to look | In the code |
|---|---|---|
| Income tax table, ₱90,000 bonus limit, rice allowance, 8% option and its ₱3 million limit | [BIR](https://www.bir.gov.ph) and new laws | `tax`, `bonusExclusion`, `riceExempt`, `freelance`, `payRange` |
| SSS rate, lowest and highest salary credit, steps, self-employed rate | [SSS circulars](https://www.sss.gov.ph/sss-circulars/) | `sss`, `freelance.sssPercent`, `freelance.injury` |
| PhilHealth rate, floor and ceiling | [PhilHealth advisories](https://www.philhealth.gov.ph/advisories/) | `philHealth`, `freelance.philHealthPercent` |
| Pag-IBIG rate and highest pay counted | [Pag-IBIG Fund](https://www.pagibigfund.gov.ph) | `pagIbig`, `freelance.pagIbigPercent` |
| GSIS rate | [GSIS](https://www.gsis.gov.ph) | `government.gsisPercent` |
| PERA, bonuses, cash gift, incentive | [DBM issuances](https://www.dbm.gov.ph) | `government` |
| Night pay and 13th month | [Labour department](https://bwc.dole.gov.ph) | `nightPercent`, and the 13th month in `payroll.ts` |
| Highest minimum wage | [Wages commission](https://nwpc.dole.gov.ph) | `minimumWageLimit` |

## If nothing changed

1. Make a new version of the rules register that says each rule was checked, by whom, when and in which document. Move the old one to `docs/superseded/`, and update its name in the documents index (`docs/README.md`), in the first lines of `src/engine/rules.ts`, in a new version of this file, and in a new version of any other document that links to it.
2. Change the dates and dated sentences in `src/text/en.ts` and `src/text/fil.ts` (list below), and the line about the national budget under "Scope and limits" in `README.md`.
3. Run `npm run check`. If a README scenario fails, correct its figures in `README.md`. Then ask the owner before pushing. A push changes the live app.

## If something changed

1. Do steps 1 and 2 above, and record the new document's number, date and link in the register.
2. Change `src/engine/rules.ts`, its version name (such as `PH-2028.01-r1`) and the expected values in `tests/unit` in the same commit. The files in `tests/unit` hold the worked cases.
3. Change the wording below in both languages, and the links in `src/ui/HowItWorks.tsx`.
4. Ask a payroll professional to confirm the changed rule. Until then, the app must keep saying it is not reviewed.
5. Run `npm run check`. If a README scenario fails, correct its figures in `README.md`. Then ask the owner before pushing.

A rate that starts in the middle of a year needs a decision first: the app uses one set of rates for a full year.

**If a check cannot be done on time,** leave the date as it is. The app always shows the date its rates were read, and old rates must never be shown with a new date.

## Words that carry a date or a rate

All are in `src/text/en.ts` and `src/text/fil.ts`.

| Where | What it says now |
|---|---|
| `reviewed` | 31 December 2026 |
| `how.checked` | How each figure was confirmed, and that nothing newer for 2027 was found |
| `how.rates` | Each rate, "2026" in the budget link, and "The 2027 budget was not yet signed" |
| `kind.assumes` | Beside the answer: PERA, the two government bonuses, the ₱5,000 cash gift and incentive, and the 8% freelance option |
| `footer.rates` | The main rates, for the printed page |
| `fields.rice`, `fields.night`, `breakdown.rows`, `shortNames.list` | ₱2,500 rice limit, night hours, ₱90,000 bonus limit, ₱2,000 PERA |

The links to the official documents are in `src/ui/HowItWorks.tsx`.

## Record

| Year | Checked on | By | Result | Payroll professional |
|---|---|---|---|---|
| 2027 | 2026-12-31 | Software research | No published change found. Budget not signed | Not yet |
| 2028 | | | | |

## Standards

References, not certifications: ISO 9001 8.5.6 (control of changes) and 7.5 (records), ISO 27001 A.5.31 (legal requirements) and A.8.32 (change management). This list can be written without approval. Changing a rate cannot: a payroll professional confirms it and the owner approves it. **Would need rework before an audit:** a named person, not only the owner, responsible for the check, and a second person who approves the change.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.0.2 | 2026-12-31 | The code no longer keeps its own copy of the date. Adds the budget line in the README |
| v1.0.1 | 2026-12-31 | Points to the documents index, and adds the README scenarios |
| v1.0.0 | 2026-12-31 | First version |
