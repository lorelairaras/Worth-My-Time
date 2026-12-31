# Payroll rules register

**Version:** v1.2.0
**Rule set in code:** `PH-2027.01-r3` (`src/engine/rules.ts`)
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

## Government workers

| Rule in the app | Source | How it was checked |
|---|---|---|
| GSIS: 9% of basic pay, with no upper limit | [RA 8291](https://lawphil.net/statutes/repacts/ra1997/ra_8291_1997.html) | Read in the law. The law once set a lower rate above a limit; a secondary source says 9% of full pay since 2003. **Ask the payroll reviewer** |
| PhilHealth 2.5% and Pag-IBIG 2%, as above | As above | As above |
| PERA ₱2,000 a month, not taxed | [2026 budget, general provisions](https://www.dbm.gov.ph/wp-content/uploads/GAA/GAA2026/VolumeIB/GENPRO.pdf), section 63; [RR 11-2018](https://bir-cdn.bir.gov.ph/local/pdf/RR%20No.%2011-2018.pdf) | Read |
| Mid-year and year-end bonus of one month each, ₱5,000 cash gift | Same provisions, section 75; Budget Circular 2017-2 through the department's news page | Read |
| Productivity incentive of ₱5,000 | [Budget Circular 2026-2](https://www.dbm.gov.ph/wp-content/uploads/Issuances/2026/Budget-Circular/BUDGET-CIRCULAR-NO.-2026-2.pdf) | Read |
| These bonuses share the ₱90,000 limit | RR 11-2018 | Cash gift and incentive are named. The mid-year bonus is **our reading** |

Left out: uniform and medical allowances (up to ₱7,000 each) and the one-time service incentive. The 2027 budget was reported as unsigned on 31 December 2026. **Check PERA again after signing.**

## Freelance workers

| Rule in the app | Source | How it was checked |
|---|---|---|
| 8% of income above ₱250,000 a year, for income up to ₱3 million | [RR 8-2018](https://bir-cdn.bir.gov.ph/local/pdf/RR%20No.%208-2018.pdf) | Read |
| Contributions do not lower that tax | RR 8-2018 and the 1701A form | **Our reading.** No direct statement was found |
| SSS 15% of salary credit, plus ₱10 or ₱30 a month | [Circular 2024-008](https://www.sss.gov.ph/wp-content/uploads/2024/12/Cir-2024-008-Self-Employed-scaled.jpg) | Read |
| PhilHealth 5%, ₱500 to ₱5,000 | Circular 2020-0005 | Read; the 2026 rate as above |
| Pag-IBIG 4%, up to ₱400 | Circular 460 | Read in a copy |

## Daily pay and optional extras

| Rule in the app | Source | How it was checked |
|---|---|---|
| Monthly basic pay is the daily rate times the workdays entered | The user's own numbers | The labour department's yearly factors are not used, because they assume a set of paid holidays. The app says every entered workday counts as paid |
| Night pay adds 10% for hours from 10 pm to 6 am | [Labour benefits handbook, 2024](https://nwpc.dole.gov.ph/wp-content/uploads/2024/11/Workers-Statutory-Monetary-Benefits-Handbook-2024-Edition.pdf) | Read |
| Rice allowance is tax-free to ₱2,500 a month; the rest joins the ₱90,000 limit | [RR 29-2025 digest](https://bir-cdn.bir.gov.ph/BIR/pdf/RR%20No.%2029-2025%20digest%20FINAL.pdf) | Digest read, not the full rule. Where the rest goes comes from secondary sources |
| Fixed allowances are taxed | RR 11-2018 | Read |
| Allowances count for SSS and Pag-IBIG, not for PhilHealth or 13th month | RA 11199, Circular 460, Circular 2020-0005 and the handbook | Read |
| 14th month counts as an other bonus | RR 11-2018 | Read |

A user decides how each item they add counts. The app does not check that choice.

## The reported "10% adjustment in 2027"

A news report in November 2026 could be read as an SSS contribution rise. [SSS Circular 2026-002](https://www.sss.gov.ph/wp-content/uploads/2026/04/CI2026-002-External.pdf) was read directly: the 10% is a **pension** increase for retirement and disability pensioners from 1 September 2027. It does not change employee contributions.

## Minimum-wage earners

The user chooses "Minimum wage" as the kind of work. The app does not look up regional rates, so it relies on that choice.

| Rule in the app | Source | How it was checked |
|---|---|---|
| Basic pay at the legal minimum is exempt from income tax | [RA 9504](https://lawphil.net/statutes/repacts/ra2008/ra_9504_2008.html), sections 1 and 2; kept by [RA 10963](https://lawphil.net/statutes/repacts/ra2017/ra_10963_2017.html), section 5 | Read in the laws' text |
| Pay above the minimum is taxed in full, not only the part above it | [Soriano v. Secretary of Finance](https://lawphil.net/judjuris/juri2017/jan2017/gr_184450_2017.html), G.R. 184450: pay above the minimum ends the status | Read in part of the decision |
| Going over ₱90,000 in bonuses does not end the exemption | Same decision, on the older ₱30,000 limit | The reasoning was read; the final ruling was not |
| The bonus part above ₱90,000 goes through the annual table on its own | None found that settles the method | **Assumption.** Published guides agree the part is taxable. Ask the payroll reviewer |
| SSS, PhilHealth and Pag-IBIG are unchanged | No exemption found | Ask the payroll reviewer |

The app refuses minimum-wage pay above ₱30,000 a month. News reports put the Metro Manila minimum at [₱755 a day from 26 September 2026](https://www.philstar.com/metro/2026/09/27/2559226/p60-ncr-wage-hike-takes-effect), with ₱780 possible from January 2027. At ₱780, the most generous yearly count of paid days (393.5) gives about ₱25,578. The wage orders were not read. Raise the limit when wages approach it.

Night pay is exempt too, and the app applies that. Not covered: an exemption for only part of a year, and holiday, overtime and hazard pay, which are also exempt. Taxed allowances cannot be entered for minimum-wage work. Monthly pay below ₱10,000 is not accepted.

Earlier versions had errors here. Up to v1.0.1 the register said the tax was always zero. In v1.0.2 the app still showed about ₱373 a year at ₱22,965 a month.

## Updating a rule

1. Read the new issuance and record its number, date and link here, in a new version of this file.
2. Change `rules.ts` and its version name in the same commit, with new expected values in the tests.
3. Check every January, and whenever an agency publishes a change.
4. If a rule is uncertain, say so in the app. Never relabel old rates as current.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.2.0 | 2026-12-31 | Rule set r3: adds government, freelance and daily pay, and the optional extras |
| v1.1.0 | 2026-12-31 | Rule set r2: the app now applies the minimum-wage exemption |
| v1.0.2 | 2026-12-31 | Corrects the minimum-wage section |
| v1.0.1 | 2026-12-31 | SSS table and Pag-IBIG rates read directly. States which two documents could not be read |
| v1.0.0 | 2026-12-31 | First version. Rates checked for January 2027 |
