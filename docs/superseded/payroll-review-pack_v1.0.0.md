# Payroll review pack

**Version:** v1.0.0
**Date:** 2026-12-31
**Status:** Ready to send. Not yet reviewed by a payroll professional
**Rule set reviewed:** `PH-2027.01-r1`

Worth My Time PH helps people compare two job offers in the Philippines. Before it goes public, someone who runs Philippine payroll needs to confirm its rates and method. All pay below is made up.

## What we ask of you

1. Fill in Part 1 using your own payroll tool or calculation, **before** looking at Part 3.
2. Answer the questions in Part 2.
3. Compare your figures with Part 3 and note any difference, even of a centavo.
4. Complete the sign-off in Part 4.

**Every case assumes:** a private-company employee aged under 60, one employer from January to December 2027, fixed monthly basic pay with no allowances, overtime, absences, loans or voluntary contributions, and a full 13th month. "Other bonuses" are cash benefits that share the ₱90,000 exclusion.

## Part 1: your figures

Monthly columns are for one month. Yearly columns are for the whole of 2027.

| Case | Basic pay a month | Other bonuses a year | SSS, month | PhilHealth, month | Pag-IBIG, month | Tax on regular pay, year | Tax on 13th month and bonuses, year | Take-home, year |
|---:|---:|---:|---|---|---|---|---|---|
| 1 | ₱18,000 | ₱0 | | | | | | |
| 2 | ₱20,250 | ₱0 | | | | | | |
| 3 | ₱25,000 | ₱0 | | | | | | |
| 4 | ₱35,000 | ₱75,000 | | | | | | |
| 5 | ₱45,000 | ₱0 | | | | | | |
| 6 | ₱60,000 | ₱31,000 | | | | | | |
| 7 | ₱100,000 | ₱0 | | | | | | |
| 8 | ₱150,000 | ₱0 | | | | | | |
| 9 | ₱200,000 | ₱100,000 | | | | | | |
| 10 | ₱800,000 | ₱0 | | | | | | |

Take-home for the year is everything received, including 13th month and bonuses, after employee contributions and tax.

## Part 2: questions

| # | Question | What the app does now | Your answer |
|---:|---|---|---|
| 1 | Is any SSS, PhilHealth, Pag-IBIG or income tax rate different for 2027? | Uses the rates published by 31 December 2026 | |
| 2 | Is PhilHealth still 5% of basic pay from ₱10,000 to ₱100,000, split equally? | Yes. We could not open Advisory 2025-0002 to confirm it | |
| 3 | When half the PhilHealth premium has a fraction of a centavo, who carries it? | Rounds the employee's share to the nearest centavo | |
| 4 | SSS uses "compensation", not basic pay. Is basic pay right when there are no allowances? | Uses basic pay | |
| 5 | Are all mandatory employee contributions deducted before tax, including the SSS provident fund part above a ₱20,000 credit? | Yes | |
| 6 | Is it fair to show regular tax as the yearly tax divided by 12? | Yes, and says a real payslip can differ | |
| 7 | Is it right to tax the part of 13th month and bonuses above ₱90,000 at the employee's top rates? | Yes: tax with that part, minus tax without it | |
| 8 | Is the ₱90,000 exclusion unchanged for 2027? | Yes | |
| 9 | Does DOLE Labor Advisory 21-26 change who gets 13th month or how it is worked out? | One twelfth of basic pay earned. We could not open this advisory | |
| 10 | For minimum-wage pay, is zero income tax on basic pay and 13th month always right? | Yes, because the yearly total is under ₱250,000 | |
| 11 | What common situation would make these results misleading for an ordinary employee? | Lists what it leaves out: allowances, overtime, holiday pay, loans, part of a year, more than one employer | |

Sources for each rate are in the [rules register](rules-register_v1.0.1.md).

## Part 3: the app's figures

Please finish Part 1 first. These figures were worked out from the rules register by separate code and match the app exactly. That shows the app follows the register. It does not show that the register is right, which is why we need you.

### Case 1: ₱18,000 a month

Pay close to minimum wage. No income tax.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱18,000 salary credit | ₱900.00 |
| PhilHealth, each month | 2.5% of ₱18,000 | ₱450.00 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱18,000.00 − ₱1,550.00) | ₱197,400.00 |
| Tax on regular pay, year | Not over ₱250,000 | ₱0.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱16,450.00 |
| Taxable part of bonuses | ₱18,000 13th month − ₱90,000, not below zero | ₱0.00 |
| Tax on that part | Tax with it, minus tax without it | ₱0.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱215,400.00 |

### Case 2: ₱20,250 a month

First SSS step above ₱20,000. The credit moves from ₱20,000 to ₱20,500.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱20,500 salary credit | ₱1,025.00 |
| PhilHealth, each month | 2.5% of ₱20,250 | ₱506.25 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱20,250.00 − ₱1,731.25) | ₱222,225.00 |
| Tax on regular pay, year | Not over ₱250,000 | ₱0.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱18,518.75 |
| Taxable part of bonuses | ₱20,250 13th month − ₱90,000, not below zero | ₱0.00 |
| Tax on that part | Tax with it, minus tax without it | ₱0.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱242,475.00 |

### Case 3: ₱25,000 a month

Just above the tax threshold. 15% rate on a small excess.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱25,000 salary credit | ₱1,250.00 |
| PhilHealth, each month | 2.5% of ₱25,000 | ₱625.00 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱25,000.00 − ₱2,075.00) | ₱275,100.00 |
| Tax on regular pay, year | 15% of the amount over ₱250,000 | ₱3,765.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱22,611.25 |
| Taxable part of bonuses | ₱25,000 13th month − ₱90,000, not below zero | ₱0.00 |
| Tax on that part | Tax with it, minus tax without it | ₱0.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱296,335.00 |

### Case 4: ₱35,000 a month, ₱75,000 other bonuses a year

Highest SSS credit, with a bonus. The taxable bonus crosses from the 15% to the 20% rate.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱35,000 salary credit | ₱1,750.00 |
| PhilHealth, each month | 2.5% of ₱35,000 | ₱875.00 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱35,000.00 − ₱2,825.00) | ₱386,100.00 |
| Tax on regular pay, year | 15% of the amount over ₱250,000 | ₱20,415.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱30,473.75 |
| Taxable part of bonuses | ₱35,000 13th month + ₱75,000 − ₱90,000, not below zero | ₱20,000.00 |
| Tax on that part | Tax with it, minus tax without it | ₱3,305.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱472,380.00 |

### Case 5: ₱45,000 a month

The app’s example: current job. Ordinary case.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱35,000 salary credit | ₱1,750.00 |
| PhilHealth, each month | 2.5% of ₱45,000 | ₱1,125.00 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱45,000.00 − ₱3,075.00) | ₱503,100.00 |
| Tax on regular pay, year | ₱22,500 + 20% of the amount over ₱400,000 | ₱43,120.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱38,331.67 |
| Taxable part of bonuses | ₱45,000 13th month − ₱90,000, not below zero | ₱0.00 |
| Tax on that part | Tax with it, minus tax without it | ₱0.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱504,980.00 |

### Case 6: ₱60,000 a month, ₱31,000 other bonuses a year

Bonus just over the exclusion. 13th month and bonus pass ₱90,000 by ₱1,000.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱35,000 salary credit | ₱1,750.00 |
| PhilHealth, each month | 2.5% of ₱60,000 | ₱1,500.00 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱60,000.00 − ₱3,450.00) | ₱678,600.00 |
| Tax on regular pay, year | ₱22,500 + 20% of the amount over ₱400,000 | ₱78,220.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱50,031.67 |
| Taxable part of bonuses | ₱60,000 13th month + ₱31,000 − ₱90,000, not below zero | ₱1,000.00 |
| Tax on that part | Tax with it, minus tax without it | ₱200.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱691,180.00 |

### Case 7: ₱100,000 a month

PhilHealth ceiling. 13th month alone passes ₱90,000.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱35,000 salary credit | ₱1,750.00 |
| PhilHealth, each month | 2.5% of ₱100,000 | ₱2,500.00 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱100,000.00 − ₱4,450.00) | ₱1,146,600.00 |
| Tax on regular pay, year | ₱102,500 + 25% of the amount over ₱800,000 | ₱189,150.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱79,787.50 |
| Taxable part of bonuses | ₱100,000 13th month − ₱90,000, not below zero | ₱10,000.00 |
| Tax on that part | Tax with it, minus tax without it | ₱2,500.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱1,054,950.00 |

### Case 8: ₱150,000 a month

Above every contribution ceiling. 25% rate.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱35,000 salary credit | ₱1,750.00 |
| PhilHealth, each month | 2.5% of ₱100,000 | ₱2,500.00 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱150,000.00 − ₱4,450.00) | ₱1,746,600.00 |
| Tax on regular pay, year | ₱102,500 + 25% of the amount over ₱800,000 | ₱339,150.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱117,287.50 |
| Taxable part of bonuses | ₱150,000 13th month − ₱90,000, not below zero | ₱60,000.00 |
| Tax on that part | Tax with it, minus tax without it | ₱15,000.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱1,542,450.00 |

### Case 9: ₱200,000 a month, ₱100,000 other bonuses a year

Higher pay with a bonus. 30% rate.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱35,000 salary credit | ₱1,750.00 |
| PhilHealth, each month | 2.5% of ₱100,000 | ₱2,500.00 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱200,000.00 − ₱4,450.00) | ₱2,346,600.00 |
| Tax on regular pay, year | ₱402,500 + 30% of the amount over ₱2,000,000 | ₱506,480.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱153,343.33 |
| Taxable part of bonuses | ₱200,000 13th month + ₱100,000 − ₱90,000, not below zero | ₱210,000.00 |
| Tax on that part | Tax with it, minus tax without it | ₱63,000.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱2,077,120.00 |

### Case 10: ₱800,000 a month

Top tax rate. 35% rate.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱35,000 salary credit | ₱1,750.00 |
| PhilHealth, each month | 2.5% of ₱100,000 | ₱2,500.00 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱800,000.00 − ₱4,450.00) | ₱9,546,600.00 |
| Tax on regular pay, year | ₱2,202,500 + 35% of the amount over ₱8,000,000 | ₱2,743,810.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱566,899.17 |
| Taxable part of bonuses | ₱800,000 13th month − ₱90,000, not below zero | ₱710,000.00 |
| Tax on that part | Tax with it, minus tax without it | ₱248,500.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱7,354,290.00 |

## Part 4: sign-off

| | |
|---|---|
| Cases that matched, out of 10 | |
| Differences found, with case number and amount | |
| Answers in Part 2 that need a change | |
| Result: approve, approve after changes, or do not approve | |
| Name and role | |
| Date | |
| May we say publicly that a payroll professional reviewed this? | |

**Keep the completed copy out of the public repository.** It has the reviewer's personal details. Record only the result, the date and the changes in the next rules register, and name the reviewer only if they agree in writing.

## After the review

1. Any difference that cannot be explained stops the launch until it is resolved.
2. A changed rate means a new rule set, a new rules register and new test figures together.
3. The app's note that no payroll professional has reviewed it stays until approval is recorded.

## Standards followed

References, not certifications.

| Part | Standard | Can it be generated without approval? |
|---|---|---|
| Cases and app figures | ISO 9001 8.3.4, verification | Yes, from the rules register and tests |
| Questions | ISO 9001 8.3.4, validation | Draft yes; owner approves before sending |
| Reviewer's figures, answers and sign-off | ISO 9001 7.5 and 8.6 | No; the reviewer completes them |
| Reviewer's details | DPTM, ISO 27001 A.5.34 | No; needs the reviewer's consent |

**Would need rework before an audit:** there is no recorded check of the reviewer's competence (ISO 9001 7.2), and no decided place or retention period for the completed copy (DPTM, ISO 27001 A.5.33). Decide both before sending it.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.0.0 | 2026-12-31 | First version |
