# Worth My Time PH

**Is the new job worth it?** Worth My Time PH compares two jobs in the Philippines by the money you keep and the hours they take, then shows what to ask for.

**[Open the app](https://lorelairaras.github.io/Worth-My-Time/)**. It is free and needs no account.

![The offer form beside the answer. Sulit, a sun with a clock face, drives a jeepney with a sign that says Tiring](docs/images/desktop_v2.0.0.png)

> **Early release.** The app gives planning estimates, not payroll, tax or legal advice. No payroll professional has reviewed the rates yet. All jobs and amounts on this page are made up.

## Contents

1. [The situation](#1-the-situation)
2. [The problem](#2-the-problem)
3. [Objectives](#3-objectives)
4. [The solution](#4-the-solution)
5. [Scenarios](#5-scenarios)
6. [Scope and limits](#6-scope-and-limits)
7. [Method](#7-method)
8. [How it is built](#8-how-it-is-built)
9. [Testing and results so far](#9-testing-and-results-so-far)
10. [Conclusion and next steps](#10-conclusion-and-next-steps)
11. [Run it yourself](#11-run-it-yourself)
12. [Documents and references](#12-documents-and-references)

## 1. The situation

Someone with a job gets an offer. The new basic pay is higher, but the work is onsite and the current job is remote. They have a few days to answer.

The offer shows the basic pay. It does not show what is left after tax, SSS, PhilHealth and Pag-IBIG, what fares and food will cost, or how many hours the trip adds each month.

Travel is easy to underestimate. One study found that people with longer commutes report lower well-being, and that better pay or housing did not make up for it [1]. We did not find a similar Philippine study.

## 2. The problem

**Basic pay alone does not show which job is better.** To compare two offers fairly, a person has to combine:

- tax and contributions, which differ for private, minimum-wage, government and freelance work
- fares, food, internet and other costs of working
- 13th month pay, bonuses and allowances
- travel time, which takes hours but is not paid

Missing one can change the answer. Two answers can also disagree: a job can leave **more money each month** and still pay **less for each hour** it takes.

Then comes a second problem: knowing what to ask for, and how to say it.

## 3. Objectives

**Main objective:** help a person in the Philippines decide whether an offer is worth it, and what would make it worth it.

The app should:

1. Work out what each job leaves after tax, contributions and the costs of working.
2. Count travel as part of the time a job takes.
3. Show monthly money and hourly pay together, even when they disagree.
4. Find the pay or number of onsite days that would match the current job.
5. Help the person ask for it politely.
6. Do all this in English and Filipino, without collecting anything.

## 4. The solution

| The person needs to know      | What the app does                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- |
| What will I really keep?      | Works out take-home pay, then takes off the costs of working                                                  |
| What does it cost me in time? | Draws the month as blocks, one for each hour, with travel in gold                                             |
| Is it worth it?               | Answers in one sentence. Sulit, a little sun with a clock for a face, shows it at a glance                    |
| What should I ask for?        | Suggests the pay or onsite days that would match the current job, with sliders to try others                  |
| How do I say it?              | Writes a message to a recruiter, or to a manager about an allowance. The person edits and sends it themselves |

It also covers 13th and 14th month pay, bonuses, allowances, night pay, paid leave, HMO, signing bonuses and up to 10 items people add themselves. Answers can be shared without amounts, printed, or saved to a file.

**Private by design.** There are no accounts, ads, analytics or cookies. What people type stays in their browser tab, and it is gone when they close it unless they save a file. GitHub, which hosts the page, records visitors' IP addresses for security.

## 5. Scenarios

Each example is a private job with 22 workdays of 8 hours, unless it says otherwise. Money left each month is after tax, contributions and work costs, without 13th month pay. Pay for each hour includes 13th month pay and counts travel time.

### Higher pay, but a daily trip

|                            | Current job |        New offer |
| -------------------------- | ----------: | ---------------: |
| Where                      |      Remote | Onsite every day |
| Basic pay a month          |     ₱45,000 |          ₱60,000 |
| Travel, there and back     |        None |          2 hours |
| Fare and extra food a day  |        None |             ₱350 |
| Internet and power a month |      ₱1,500 |             None |
| **Left each month**        |     ₱36,832 |      **₱42,332** |
| **Earned per hour**        | **₱230.58** |          ₱215.14 |

The offer leaves ₱5,500 more each month but pays ₱15.44 less per hour. **What to ask for:** ₱63,933 a month, or at most 17 onsite days.

### Lower pay, but no trip

|                            |      Current job |   New offer |
| -------------------------- | ---------------: | ----------: |
| Where                      | Onsite every day |      Remote |
| Basic pay a month          |          ₱45,000 |     ₱40,000 |
| Travel, there and back     |        2.5 hours |        None |
| Fare and extra food a day  |             ₱330 |        None |
| Internet and power a month |             None |      ₱1,500 |
| **Left each month**        |          ₱31,072 | **₱32,932** |
| **Earned per hour**        |          ₱150.74 | **₱206.05** |

Basic pay falls by ₱5,000, yet the person keeps ₱1,860 more each month and gets back 55 hours of travel.

### From employee to freelance

|                            |           Current job |  New client |
| -------------------------- | --------------------: | ----------: |
| Where                      | Hybrid, 8 onsite days |      Remote |
| Pay a month                |               ₱50,000 |     ₱60,000 |
| Travel, there and back     |               2 hours |        None |
| Fare and extra food a day  |                  ₱350 |        None |
| Tools and internet a month |                  None |      ₱3,000 |
| 13th month pay             |                   Yes |          No |
| **Left each month**        |               ₱39,432 | **₱45,187** |
| **Earned per hour**        |               ₱227.07 | **₱256.74** |

A freelancer pays the full SSS, PhilHealth and Pag-IBIG contributions and has no 13th month pay. Tax here is the 8% option. This fee still comes out ahead. Below ₱53,999 a month, it would earn less per hour than the current job.

A test works out these results again on every change, so they stay the same as the app's.

## 6. Scope and limits

**Who it is for:** adults who have a job in the Philippines and are weighing one offer.

| Included                                                         | Not included                                    |
| ---------------------------------------------------------------- | ----------------------------------------------- |
| Private, minimum-wage, daily-paid, government and freelance work | Overtime, holiday and hazard pay                |
| Remote, hybrid and onsite work                                   | Part of a year, or several employers at once    |
| English and Filipino, light and dark                             | Accounts, saved history or a score for each job |

**The scope is complete and closed.** From here, only fixes, wording corrections and changes in the law are added.

**Limits to keep in mind**

- It uses one set of rates for a full year, and says when they were last checked.
- Some rates could not be read in the official document, and a few rules are our own reading of the law. The rules register marks each one.
- The 2027 national budget was not signed when the rates were checked, so government pay may change.
- Freelance tax uses the 8% option only, not the graduated table.
- It cannot weigh health, family, career growth or how a workplace feels.
- It relies on the numbers people enter, including which kind of work they choose.
- We have not yet tested whether it helps people decide better.

## 7. Method

1. **Take-home pay.** Income tax, SSS or GSIS, PhilHealth and Pag-IBIG are worked out from published rules, in whole centavos.
2. **Costs of working.** Fares and extra food count for onsite days only. Other costs count every month.
3. **Time.** Work hours plus travel hours, less paid leave.
4. **Two answers.**

   ```text
   Left each month  =  (regular take-home pay + tax-free cash − work costs) ÷ 12
   Earned per hour  =  (regular take-home pay + tax-free cash − work costs + bonuses after tax) ÷ (work hours + travel hours)
   ```

5. **What would match.** The app looks for the lowest pay, and the most onsite days, that earn at least as much per hour as the current job.

Every amount and hour in both lines is for a full year. The value of an HMO and a one-time signing bonus are shown but never counted. The [rules register](docs/README.md) lists every rate, where it came from and how it was checked.

## 8. How it is built

A static website made with React, TypeScript and Vite. It has no server and no database.

```mermaid
flowchart LR
  A[What people type] --> B[form: checks it]
  B --> C[engine: works it out]
  R[Dated rates] --> C
  C --> D[ui: shows the answer]
  T[text: English and Filipino] --> D
```

| Folder              | What it holds                                                        |
| ------------------- | -------------------------------------------------------------------- |
| `src/engine`        | Pay rules and calculations. It depends on nothing else               |
| `src/form`          | The fields, their limits and checks, and saved files                 |
| `src/text`          | Every word in the app, one file for each language                    |
| `src/ui`            | The page itself, its settings and the sentences that give the answer |
| `src/ui/offers`     | The form for the two jobs                                            |
| `src/ui/answer`     | The answer, month blocks, details and sharing                        |
| `src/ui/terms`      | What to ask for, the sliders and the message                         |
| `src/ui/scenes`     | Sulit and the pictures                                               |
| `src/ui/components` | Standard buttons, boxes and tables that every screen shares          |
| `src/ui/styles`     | Layout and colors. Every color is in `tokens.css`                    |
| `brand`             | The source of the brand sheet                                        |
| `tests`             | Tests for the calculations, the words and the whole app in a browser |
| `docs`              | The project's documents                                              |

Calculations never depend on screens. A check stops any change that breaks this.

## 9. Testing and results so far

| Question                              | Result                                                                                                                                                                 |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Does it calculate what the rules say? | Yes, against worked cases, including figures from separate code. **No payroll professional has confirmed them**                                                        |
| Does it work in common browsers?      | Yes. Every change is tested in the engines behind Chrome, Firefox and Safari, and at two phone sizes                                                                   |
| Can more people use it?               | Automatic accessibility checks pass, along with tests for keyboard use, large text and narrow screens. **No person has tried the current design with a screen reader** |
| Is the Filipino natural?              | The owner read and approved every phrase. **An independent fluent speaker has not**                                                                                    |
| Does it help people decide?           | **Not known yet.** A pilot with 10 job seekers is planned                                                                                                              |

Every change must pass all checks before it reaches the live app.

## 10. Conclusion and next steps

The app does what it set out to do: it puts pay, costs and time into one answer, and turns that answer into something to ask for. Whether this helps people choose better is still an open question.

Next, in order:

1. A payroll professional checks the rates.
2. An independent fluent speaker checks the Filipino, and someone tries the app with a screen reader and on real phones.
3. Ten job seekers try it, and what they find gets fixed.
4. The rates are checked every January, and when the national budget is signed.

## 11. Run it yourself

You need [Node](https://nodejs.org) 22 or newer.

```sh
npm ci
npm run dev
```

If Windows PowerShell blocks `npm`, type `npm.cmd` instead. [CONTRIBUTING.md](CONTRIBUTING.md) explains the other commands, how to make a change and how the app is published.

## 12. Documents and references

The [documents index](docs/README.md) lists the specification, pay rules, test records and plans.

[1] Stutzer, A., & Frey, B. S. (2008). Stress that doesn't pay: The commuting paradox. _Scandinavian Journal of Economics_, 110(2), 339–366. We read the [abstract](https://econpapers.repec.org/RePEc:bla:scandj:v:110:y:2008:i:2:p:339-366), not the full paper.

**License.** No license has been chosen yet, so please ask before reusing the code. The fonts, Archivo and Baloo 2, are under the SIL Open Font License 1.1.
