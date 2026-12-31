# Payroll review: the app's figures

**Version:** v1.1.4
**Date:** 2026-12-31
**Rule set:** `PH-2027.01-r2`

**For the reviewer:** open this only after completing Parts 1 and 2 of the [review pack](payroll-review-pack_v1.2.4.md).

Separate code worked these out from the [rules register](superseded/rules-register_v1.1.0.md), and they match the app exactly. That shows the app follows the register. It does not show that the register is right, which is what the review is for.

## Summary

| Case | Basic pay | Other bonuses | SSS | PhilHealth | Pag-IBIG | Tax on regular pay | Tax on bonuses | Take-home, year |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | ₱18,000 | ₱0 | ₱900.00 | ₱450.00 | ₱200.00 | ₱0.00 | ₱0.00 | ₱215,400.00 |
| 2 | ₱20,000 | ₱150,000 | ₱1,000.00 | ₱500.00 | ₱200.00 | ₱0.00 | ₱7,440.00 | ₱382,160.00 |
| 3 | ₱25,000 | ₱0 | ₱1,250.00 | ₱625.00 | ₱200.00 | ₱3,765.00 | ₱0.00 | ₱296,335.00 |
| 4 | ₱34,749.80 | ₱0 | ₱1,725.00 | ₱868.75 | ₱200.00 | ₱20,020.89 | ₱0.00 | ₱398,201.51 |
| 5 | ₱35,000 | ₱75,000 | ₱1,750.00 | ₱875.00 | ₱200.00 | ₱20,415.00 | ₱3,305.00 | ₱472,380.00 |
| 6 | ₱60,000 | ₱31,000 | ₱1,750.00 | ₱1,500.00 | ₱200.00 | ₱78,220.00 | ₱200.00 | ₱691,180.00 |
| 7 | ₱100,000 | ₱0 | ₱1,750.00 | ₱2,500.00 | ₱200.00 | ₱189,150.00 | ₱2,500.00 | ₱1,054,950.00 |
| 8 | ₱150,000 | ₱0 | ₱1,750.00 | ₱2,500.00 | ₱200.00 | ₱339,150.00 | ₱15,000.00 | ₱1,542,450.00 |
| 9 | ₱200,000 | ₱100,000 | ₱1,750.00 | ₱2,500.00 | ₱200.00 | ₱506,480.00 | ₱63,000.00 | ₱2,077,120.00 |
| 10 | ₱800,000 | ₱0 | ₱1,750.00 | ₱2,500.00 | ₱200.00 | ₱2,743,810.00 | ₱248,500.00 | ₱7,354,290.00 |
| 11 | ₱22,964.58 (minimum wage) | ₱0 | ₱1,150.00 | ₱574.11 | ₱200.00 | ₱0.00 | ₱0.00 | ₱275,450.22 |
| 12 | ₱22,964.58 (minimum wage) | ₱400,000 | ₱1,150.00 | ₱574.11 | ₱200.00 | ₱0.00 | ₱12,444.69 | ₱663,005.53 |
| 13 | ₱23,500 | ₱0 | ₱1,175.00 | ₱587.50 | ₱200.00 | ₱1,267.50 | ₱0.00 | ₱280,682.50 |

## How the app answers the questions

| # | What the app does |
|---:|---|
| 1 | Uses the rates published by 31 December 2026 |
| 2 | 5% of basic pay from ₱10,000 to ₱100,000, split equally. We could not open Advisory 2025-0002 to confirm it |
| 3 | Rounds the employee's share to the nearest centavo, with halves going up |
| 4 | Basic pay |
| 5 | All of SSS, including the provident fund part, PhilHealth and Pag-IBIG |
| 6 | Yearly tax divided by 12, with a note that a real payslip can differ |
| 7 | Tax with that part, minus tax without it, taken from the bonuses |
| 8 | ₱90,000 for both together |
| 9 | One twelfth of basic pay earned in the year. We could not open this advisory |
| 10 | Basic pay is not taxed. The bonus part above ₱90,000 goes through the annual table on its own. After any raise above the minimum, all basic pay counts for tax |
| 11 | Lists what it leaves out: overtime, holiday pay, loans, part of a year, more than one employer |

## Working for each case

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

### Case 2: ₱20,000 a month, ₱150,000 other bonuses a year

Low pay with a large bonus. Regular pay is untaxed, but part of the bonus is taxed.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱20,000 salary credit | ₱1,000.00 |
| PhilHealth, each month | 2.5% of ₱20,000 | ₱500.00 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱20,000.00 − ₱1,700.00) | ₱219,600.00 |
| Tax on regular pay, year | Not over ₱250,000 | ₱0.00 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱18,300.00 |
| Taxable part of bonuses | ₱20,000 13th month + ₱150,000 − ₱90,000, not below zero | ₱80,000.00 |
| Tax on that part | Tax with it, minus tax without it | ₱7,440.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱382,160.00 |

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

### Case 4: ₱34,749.80 a month

Just below the top SSS step. Half the PhilHealth premium is ₱868.745, exactly half a centavo.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱34,500 salary credit | ₱1,725.00 |
| PhilHealth, each month | 2.5% of ₱34,749.80 | ₱868.75 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱34,749.80 − ₱2,793.75) | ₱383,472.60 |
| Tax on regular pay, year | 15% of the amount over ₱250,000 | ₱20,020.89 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱30,287.64 |
| Taxable part of bonuses | ₱34,749.80 13th month − ₱90,000, not below zero | ₱0.00 |
| Tax on that part | Tax with it, minus tax without it | ₱0.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱398,201.51 |

### Case 5: ₱35,000 a month, ₱75,000 other bonuses a year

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

### Case 11: ₱22,964.58 a month, minimum wage

Minimum wage: ₱755 a day, 365 paid days. The basic pay is exempt.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱23,000 salary credit | ₱1,150.00 |
| PhilHealth, each month | 2.5% of ₱22,964.58 | ₱574.11 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Regular pay after contributions, year | 12 × (₱22,964.58 − ₱1,924.11) | ₱252,485.64 |
| Tax on regular pay, year | Exempt: minimum wage | ₱0.00 |
| Average take-home, each month | (Regular pay after contributions − tax) ÷ 12 | ₱21,040.47 |
| Taxable part of bonuses | ₱22,964.58 13th month − ₱90,000, not below zero | ₱0.00 |
| Tax on that part | Annual table on that part alone | ₱0.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱275,450.22 |

### Case 12: ₱22,964.58 a month, minimum wage, ₱400,000 other bonuses a year

Minimum wage with a very large bonus. Made up to test the rule: only the bonus above ₱90,000 is taxed.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱23,000 salary credit | ₱1,150.00 |
| PhilHealth, each month | 2.5% of ₱22,964.58 | ₱574.11 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Regular pay after contributions, year | 12 × (₱22,964.58 − ₱1,924.11) | ₱252,485.64 |
| Tax on regular pay, year | Exempt: minimum wage | ₱0.00 |
| Average take-home, each month | (Regular pay after contributions − tax) ÷ 12 | ₱21,040.47 |
| Taxable part of bonuses | ₱22,964.58 13th month + ₱400,000 − ₱90,000, not below zero | ₱332,964.58 |
| Tax on that part | Annual table on that part alone | ₱12,444.69 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱663,005.53 |

### Case 13: ₱23,500 a month

Just above that minimum wage. Not exempt, so all basic pay counts.

| Step | Working | App's figure |
|---|---|---:|
| SSS, each month | 5% of a ₱23,500 salary credit | ₱1,175.00 |
| PhilHealth, each month | 2.5% of ₱23,500 | ₱587.50 |
| Pag-IBIG, each month | 2% of ₱10,000 | ₱200.00 |
| Taxable regular pay, year | 12 × (₱23,500.00 − ₱1,962.50) | ₱258,450.00 |
| Tax on regular pay, year | 15% of the amount over ₱250,000 | ₱1,267.50 |
| Average take-home, each month | (Taxable regular pay − tax) ÷ 12 | ₱21,431.88 |
| Taxable part of bonuses | ₱23,500 13th month − ₱90,000, not below zero | ₱0.00 |
| Tax on that part | Tax with it, minus tax without it | ₱0.00 |
| Take-home for the year | 12 months + bonuses − tax on bonuses | ₱280,682.50 |

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.1.4 | 2026-12-31 | Links to review pack v1.2.4. Answer 11 no longer lists allowances, which the app now covers. Figures unchanged |
| v1.1.3 | 2026-12-31 | Links updated after old documents moved to `superseded/`. Figures unchanged |
| v1.1.2 | 2026-12-31 | Links to review pack v1.2.2. Figures unchanged |
| v1.1.1 | 2026-12-31 | Links to review pack v1.2.1. Figures unchanged |
| v1.1.0 | 2026-12-31 | Adds cases 11 to 13. Cases 1 to 10 are unchanged |
| v1.0.0 | 2026-12-31 | First version |
