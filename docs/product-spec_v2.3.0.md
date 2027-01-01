# Worth My Time PH: product specification

**Version:** v2.3.0
**Date:** 2027-01-01
**Status:** Scope locked by the owner on 2026-12-31. Live as an early release
**Replaces:** the prototype plan dated 31 December 2026

## 1. The decision it supports

Should I take a job that pays more if it changes my commute, and what should I ask for?

The user is comparing a current job with one offer in the Philippines. They leave knowing three things: what they keep each month, what each hour earns once travel counts, and the salary or number of onsite days that would make the offer worth it.

## 2. Scope

**This scope is locked.** On 2026-12-31 the owner set it as the full scope of the 2026 version. R1 to R17 were everything the app did. On 2027-01-01 the owner added R18. The [release scope](README.md) shows how each one was checked.

| Allowed without reopening the scope | Needs the owner's decision and a new version of this document |
|---|---|
| Fixing mistakes, security and accessibility | Anything under "Not in this version" |
| Corrected wording from the Filipino checker | A new kind of work, benefit, language or screen |
| Rates and rules that the law changes, following the [yearly rate check](yearly-rate-check_v1.0.2.md) | A new way of working out the answer |
| Changes a payroll professional asks for in rules already covered | Anything that stores or sends what people type |

| ID | Requirement | Acceptance |
|---|---|---|
| R1 | Compare two offers in one form | Both offers share each row label. Editing one never changes the other |
| R2 | Cover common kinds of work | Private, minimum wage, daily paid, government and freelance each use their own rules. The answer states what each one takes for granted |
| R2a | Minimum-wage pay | Choosing it removes income tax from basic pay. Any raise, in a suggestion or a slider, ends the exemption. Pay above ₱30,000 is refused |
| R2b | Optional pay and benefits | 14th month, allowances, rice allowance, night pay, paid leave and signing bonus stay folded away and start at zero. A signing bonus is shown and never counted in yearly or hourly figures |
| R2c | Items people add | Up to 10, each with a name, an amount for each job and a choice of how it counts. They can be removed |
| R3 | Remote, hybrid and onsite | Remote hides and ignores travel. Hybrid takes 1 to workdays minus 1 onsite days |
| R4 | Take-home pay | SSS, PhilHealth, Pag-IBIG, income tax, 13th month and other bonuses, in whole centavos |
| R5 | Answer in a sentence | Monthly cash and hourly pay appear together, including when they disagree |
| R6 | Show the month | One block per hour, one column per workday, travel in its own colour |
| R7 | Matching terms | First whole-peso salary, and most onsite days, that keep the current hourly pay |
| R8 | Try other terms | Salary and onsite-day sliders update a chart and can be copied into the offer |
| R9 | Recover from mistakes | A bad value removes the result, names the field and links to it. Other values stay |
| R10 | Share without exposing pay | The summary leaves out peso amounts unless the user adds them |
| R11 | Print or save as PDF | Both offers' inputs, the answer, the breakdown and the assumptions |
| R12 | Privacy | No account, ads, storage, analytics or upload. The built page's security policy stops scripts from opening connections. Language and colours are kept in the page address only |
| R13 | Accessibility | WCAG 2.2 AAA is the design target: 7:1 text, 44 px targets, focus never covered, 320 px width, 200% text, reduced motion. No conformance claim is made |
| R14 | Keep your own copy | Entries can be saved to a file on the user's device and opened again. A file that is not valid changes nothing |
| R15 | English and Filipino | One switch changes every word. A missing translation stops the build |
| R16 | Light and dark | Follows the device until the user chooses |
| R17 | Write a message | A ready message to a recruiter about the offer, or to a manager about an allowance. The user can edit and copy it, in either language. It never mentions their current pay, never suggests terms that earn less per hour than the offer, and is never sent by the app |
| R18 | Search and shared links | The title, the description and a short explanation are in the page file, in English, so search engines and link previews can read them without running the app. Google runs the app, so it uses the title, the description and the calculator's own words, not the explanation. A shared link shows a picture of Sulit. Nothing is tracked |

### Not in this version

| Idea | Why it waits |
|---|---|
| Saving inside the browser | Pay details left on a shared device are a privacy risk. R14 gives the user a file instead |
| Advertising | It would need tracking or outside scripts, which R12 rules out |
| Donations | Needs a payment provider and the owner's approval |
| Job-quality score | Weights invite false precision. The answer stays about money and time |
| Accounts, sync, database | Nothing here needs a server |
| Overtime, holiday and hazard pay, part of a year, several employers | Each has its own rules. "How it works" says they are left out |
| Freelance tax by the graduated table | The 8% option is simpler and the more common choice to explain. Add if testers need it |

## 3. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| Extend the prototype's plain JavaScript | Smallest download, but the page is rebuilt from text on each keystroke, which fights focus and testing | No |
| React, TypeScript and Vite, static output | About 70 kB more to download; typed, testable, same tools as the owner's other apps | **Chosen** |
| Full stack with accounts and a database | Allows sync, but collects salaries for no feature in scope | No |

## 4. Architecture

```mermaid
flowchart LR
  F[Form text] --> V[validate.ts]
  V -->|problems| P[Named problems with links]
  V -->|clean offers| E[engine: payroll, estimate, solve]
  R[rules.ts, dated] --> E
  E --> A[Answer and month blocks]
  E --> N[Matching terms and sliders]
  E --> T[Breakdown, print, summary]
```

- `src/engine` has no interface code and no dependencies. Money is integer centavos; time is integer minutes.
- `src/form` turns text into offers. Nothing reaches the engine unchecked.
- `src/ui` draws. It does no payroll arithmetic. Its screens are grouped by part of the page: `offers`, `answer`, `terms` and `scenes`.
- `engine`, `form` and `text` never import from `ui`, and `engine` imports from none of the others. Lint checks this.
- `src/text` holds every word, in one file for each language.
- `src/ui/components` holds the standard parts: button, choice, select, number and text boxes, slider, checkbox, dialog, row and comparison table. Screens use these and do not style their own.
- `src/ui/styles/tokens.css` holds every shared colour, size and space, for both themes. The pictures keep their own colours. A test checks each colour pair, except turned-off buttons.
- State lives in memory and is gone on reload.
- Output is static files with relative paths, so any static host works.
- GitHub Pages is set up as the host. The checks publish the exact files they tested, and only while Pages is turned on in the repository settings.

## 5. Design

**Idea:** Sulit is a little sun with a clock for a face, drawn where the new job is: at a home desk for remote, between home and office for hybrid, and driving a jeepney with clocks for wheels when onsite. "Sulit" is Filipino for "worth it". A sign gives the answer in a word or two, and Sulit's face matches it. The headline says the same in full, so nothing depends on the picture. The [brand sheet](brand-sheet_v1.1.0.pdf) shows the character, the six expressions, the logo and the colours.

Below it, one block stands for one hour of the month, with travel in gold on top.

| Token | Light | Dark | Use |
|---|---|---|---|
| Ink | `#12322a` | `#eef5f1` | Text |
| Jade | `#0b5a40` | `#8fe0b2` | New offer |
| Ube | `#63308c` | `#d3b8f5` | Current job |
| Gold | `#ffc62e` | `#ffcf4d` | Top bar and travel in light; buttons and links in dark |
| Night | `#084a34` | `#10271f` | The answer panel |

- **Type:** Baloo 2 for headings, buttons and figures. Archivo for reading.
- **Layout:** one sheet with shared row labels. The answer fills the right side of the window. On phones the sheet keeps both columns, and a bar at the bottom keeps the answer in view.
- **Movement:** one small bump when the answer changes, and none when the device asks for less motion.

### Words to use

| Use | For | Not |
|---|---|---|
| Current job, New offer | The two jobs | Job A, Job B, option |
| Basic pay | Fixed pay before extras | Salary, wage, base |
| Workday, onsite day | Days worked, days at the workplace | Shift, office day, RTO |
| Travel | Going to and from work | Commute |
| Work costs | What the job makes you spend | Expenses, deductions |
| Left each month | Pay after tax, contributions and work costs | Net, disposable income |
| Earned per hour | Yearly money left, divided by work and travel hours | Effective rate |

## 6. Standards followed

References, not certifications. Nothing here has been audited.

| Document | Standard | Can it be generated without approval? |
|---|---|---|
| This specification | ISO 9001 8.3, ISO 27001 A.8.25 | Draft yes; owner approves |
| Rules register | ISO 9001 7.5 and 8.5.6 | No; a payroll reviewer confirms |
| Brand sheet | ISO 9001 8.3 | Draft yes; owner approves |
| Yearly rate check | ISO 9001 8.5.6, ISO 27001 A.5.31 | The list yes; rate changes no |
| QA record | ISO 9001 7.5, WCAG 2.2 | Yes, from real results |
| Privacy statement in the app | DPTM, ISO 27001 A.5.34 | Draft yes; owner approves |

### Would need rework before an audit

| Standard | Gap |
|---|---|
| SOC 2 CC8.1, ISO 27001 A.8.32 | One person owns the repository, so nobody else approves a change |
| ISO 9001 8.3.4 | Rates have no sign-off from a payroll professional |
| ISO 27001 A.5.23 | GitHub Pages is the host. Its logging and terms have not been reviewed, and it cannot send a `frame-ancestors` header, so other sites could show the app inside their page. The risk is low without accounts or payments. A host that sets headers would close it |
| DPTM | The app holds no personal data. Files are saved by the user, on their device. Accounts or donations would need a retention rule and a consent step first |

## 7. Before a public launch

1. An independent fluent Filipino speaker checks `src/text/fil.ts`. The owner approved the wording on 2026-12-31. Six phrases changed after that, and the owner approved those on 2027-01-01.
2. A Philippine payroll reviewer checks at least 10 cases against the engine.
3. Someone uses it with a screen reader and on a real iPhone and Android phone.
4. Ten job seekers compare two made-up offers. The target is 8 who finish without help and can explain both the money and the time.
5. Done on 2026-12-31: the owner turned on GitHub Pages. The steps are in `CONTRIBUTING.md`.

Turning on Pages makes the app public. If that happens before steps 1 to 4 are done, it is an early release: the owner accepts it, and that decision is recorded here (ISO 9001 8.6).

**Early release accepted by the owner on 2026-12-31.** Steps 1 to 4 are still open. The app says that no payroll professional has reviewed it.

## Changelog

| Version | Date | Change |
|---|---|---|
| v2.3.0 | 2027-01-01 | Adds R18, search and shared links, which the owner asked for |
| v2.2.4 | 2027-01-01 | Records the owner's approval of the six changed Filipino phrases. Links go through the document index, so a new version of one document no longer changes the others. No change to the scope |
| v2.2.3 | 2027-01-01 | Updates a link. No other change |
| v2.2.2 | 2026-12-31 | Links the release scope. Corrects what is said about colours and the Filipino check. No change to the scope |
| v2.2.1 | 2026-12-31 | Describes the new folders under `src/ui` and the check that keeps layers apart. No change to the scope |
| v2.2.0 | 2026-12-31 | Adds R17, the message. Locks the scope and links the yearly rate check |
| v2.1.1 | 2026-12-31 | Records the owner's decision to release early |
| v2.1.0 | 2026-12-31 | Adds publishing through GitHub Pages, and what an audit would ask about it |
| v2.0.1 | 2026-12-31 | Links to brand sheet v1.1.0 |
| v2.0.0 | 2026-12-31 | New brand and design, AAA target, five kinds of work, optional and custom benefits, Filipino, dark theme, private files, standard terms |
| v1.1.0 | 2026-12-31 | Adds minimum-wage pay (R2a) |
| v1.0.1 | 2026-12-31 | R12 states exactly what the security policy does |
| v1.0.0 | 2026-12-31 | First version. Replaces the prototype plan with a tested scope, new layout and new stack |
