# Payroll rules register

**Version:** v1.0.2
**Rule set in code:** `PH-2027.01-r1` (`src/engine/rules.ts`)
**Reviewed:** 2026-12-31, by document research. **No payroll professional has reviewed it.**

| Rule | Figure | Source | How it was checked | 2027 |
|---|---|---|---|---|
| Income tax | 0, 15, 20, 25, 30, 35% from ₱250,000, 400,000, 800,000, 2 million and 8 million | [RA 10963](https://lawphil.net/statutes/repacts/ra2017/ra_10963_2017.html), section 5, schedule from 1 January 2023 | Read in the law's text | No end date. Later amendments were not searched exhaustively |
| Bonus exclusion | ₱90,000 for 13th month and other benefits together | RA 10963, section 9 | Read in the law's text | Bills to raise it were reported as pending, not law |
| SSS | Employee 5% of salary credit, ₱5,000 to ₱35,000 | [RA 11199](https://lawphil.net/statutes/repacts/ra2019/ra_11199_2019.html), section 4(a)(9) | Read in the law's text | The law's last step is 2025. [SSS lists no newer schedule](https://www.sss.gov.ph/sss-circulars/) |
| SSS salary credit steps | ₱500 steps, midpoint up | [Circular 2024-006 table](https://www.sss.gov.ph/wp-content/uploads/2024/12/2025-SSS-Contribution-Table-rev.pdf) | Read in the circular; its employee column matches the engine at every step | As above |
| PhilHealth | 5% of basic pay from ₱10,000 to ₱100,000, half paid by the employee | [Advisory 2025-0002](https://www.philhealth.gov.ph/advisories/2025/PA2025-0002.pdf) | Three secondary sources agree. The advisory could not be read by the tools used | None of the ten newest advisories on 31 December 2026 sets a rate |
| Pag-IBIG | 2% of pay up to ₱10,000; 1% at ₱1,500 or less | [Circular 460, as summarised](https://mfbm.bangsamoro.gov.ph/wp-content/uploads/2024/08/BBC-2024-004.pdf) | Read in a government circular that quotes Circular 460. The Fund's own circular was not read | No change reported by 15 December 2026 |
| 13th month | One twelfth of basic pay earned in the year | [DOLE Labor Advisory 21-26](https://bwc.dole.gov.ph/wp-content/uploads/2026/11/LA-21-26-Guidelines-on-the-Payment-of-Thirteenth-Month-Pay.pdf) | Carried over from the prototype. The site refused the document on 31 December 2026 | Yearly advisory |

## The reported "10% adjustment in 2027"

A news report in November 2026 could be read as an SSS contribution rise. [SSS Circular 2026-002](https://www.sss.gov.ph/wp-content/uploads/2026/04/CI2026-002-External.pdf) was read directly: the 10% is a **pension** increase for retirement and disability pensioners from 1 September 2027. It does not change employee contributions.

## Minimum-wage earners

Their basic pay is exempt from income tax ([RA 10963](https://lawphil.net/statutes/repacts/ra2017/ra_10963_2017.html), section 5). **The app does not apply this exemption.** It starts to show tax at about ₱22,727 a month.

News reports put the Metro Manila minimum at [₱755 a day from 26 September 2026](https://www.philstar.com/metro/2026/09/27/2559226/p60-ncr-wage-hike-takes-effect). The wage order itself was not read. Paid for 365 days a year, that is about ₱22,965 a month, and the app shows about ₱373 of tax a year that is not owed. Paid for 313 days, it is about ₱19,693 and the app correctly shows none. The app says this under "How it works". Holiday, overtime and night pay are not modelled.

Versions up to v1.0.1 said the result was always zero. That was wrong.

## Updating a rule

1. Read the new issuance and record its number, date and link here, in a new version of this file.
2. Change `rules.ts` and its version name in the same commit, with new expected values in the tests.
3. Check every January, and whenever an agency publishes a change.
4. If a rule is uncertain, say so in the app. Never relabel old rates as current.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.0.2 | 2026-12-31 | Corrects the minimum-wage section |
| v1.0.1 | 2026-12-31 | SSS table and Pag-IBIG rates read directly. States which two documents could not be read |
| v1.0.0 | 2026-12-31 | First version. Rates checked for January 2027 |
