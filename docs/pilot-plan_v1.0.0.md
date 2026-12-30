# Pilot plan: 10 job seekers

**Version:** v1.0.0
**Date:** 2026-12-31
**Status:** Draft. The owner makes the decisions in section 2 first. Nobody has been contacted
**Use with:** the [session script](pilot-script_v1.0.0.md) and the [feedback form](pilot-form_v1.0.0.md)

## 1. What we want to learn

Can a job seeker use the app without help, and explain both what an offer pays and what it costs in time?

**Target:** at least 8 of 10 people pass Task 1. A person passes when all three are true:

1. They enter both offers and reach the answer without help.
2. They say, in their own words, that the new offer leaves more money each month.
3. They say, in their own words, that it takes more time, or pays less for each hour.

Choosing either job is fine. There is no right choice.

Tasks 2 to 4 are recorded but do not count towards the target.

**What 8 of 10 can tell us:** it shows whether the app is badly confusing. It does not prove that 80% of job seekers will manage. With 10 people, a result of 8 fits a true rate anywhere from about 49% to 94% (95% Wilson interval).

## 2. Decisions for the owner

| Decision | Suggestion |
|---|---|
| Who runs the sessions | Someone who did not design the app, if possible. People are kinder to its maker |
| Thank-you gift, and how much | A small one, the same for everyone, given even if they stop early |
| Where notes are kept | A private folder outside this repository |
| How long notes are kept | Delete names and contact details one week after the last session, and session notes after the findings are written |
| Who answers questions about personal data | One named person with an email address, added to the form |

## 3. Who to invite

Adults aged 18 or over who are working or looking for work in the Philippines, and have not seen the app. Aim for this mix. One person can fill several rows.

| People | At least |
|---|---:|
| Travel more than one hour a day for work | 4 |
| Have looked at a job offer in the past year | 5 |
| Use an Android phone as their main device | 5 |
| Work outside Metro Manila | 3 |
| Earn near the minimum wage | 2 |
| Rarely use spreadsheets or finance apps | 3 |

Leave out close family, people who work in payroll, and anyone who reports to the owner. Never ask what a person earns. For the minimum-wage row, ask only whether they would describe their pay that way, and accept no answer.

People who use a screen reader or large text are welcome. The separate screen-reader check in the specification still needs doing.

## 4. How to run it before the app is online

The app has no address yet, so each session uses **the owner's phone or laptop**, in person. Nothing needs to be published.

**On a phone.** The computer and phone share a private Wi-Fi or hotspot. On the computer, run these in the project folder:

```powershell
npm run build
```

```powershell
npm run preview -- --host
```

Open the "Network" address it prints on the phone. Windows may ask about its firewall. Allow private networks only. Other devices on that Wi-Fi can open the page while it runs, so do not use public Wi-Fi. Press Ctrl+C after the session to stop it.

**On a laptop.** Run the same commands without `-- --host` and open the "Local" address.

Use a phone for at least 7 of the 10 sessions, because the layout is tightest there.

## 5. Schedule

| Step | Sessions | Purpose |
|---|---|---|
| Rehearsal | 1, not counted | Test the phone setup, the timing and the wording |
| First group | 5 | Find the big problems |
| Pause | None | Read the notes before going on |
| Second group | 5 | Finish the count |

A session takes about 30 minutes. Leave 15 minutes between them for notes.

**At the pause:** if three or more of the first five fail Task 1 for the same reason, stop. Fix it, then start the count again with 10 new people. Do not change the app in the middle of a count.

**Stop at once** if the app shows a wrong amount, or if someone is upset by the session.

## 6. After the sessions

Give each problem a level, using what happened and not how strongly someone felt.

| Level | Meaning | Action |
|---|---|---|
| 1 | Led someone to a wrong conclusion about money or time | Fix before launch |
| 2 | Stopped someone, or they needed help | Fix before launch if two or more people had it |
| 3 | Slowed someone down | List it and decide later |

| Result | What to do |
|---|---|
| 8 to 10 pass and no level 1 problem | Pilot passed |
| 8 to 10 pass with a level 1 problem | Fix it, then check the fix with 3 new people |
| 5 to 7 pass | Fix the main causes, then test with 10 new people |
| 0 to 4 pass | Rethink the form or the answer before testing again |

Passing the pilot does not replace the payroll review, the screen-reader check or the choice of host.

| Person | Device | Task 1: without help | Task 1: money | Task 1: time | Pass | Task 2 | Task 3 | Task 4 | Problems, with level |
|---|---|---|---|---|---|---|---|---|---|
| P01 | | | | | | | | | |
| P02 | | | | | | | | | |
| P03 | | | | | | | | | |
| P04 | | | | | | | | | |
| P05 | | | | | | | | | |
| P06 | | | | | | | | | |
| P07 | | | | | | | | | |
| P08 | | | | | | | | | |
| P09 | | | | | | | | | |
| P10 | | | | | | | | | |

**Keep the filled-in table out of this repository.** Publish only totals and problems, with no quotes that could identify someone.

## 7. Privacy

- Notes use codes, P01 to P10. The list that links codes to names is a separate file and is deleted first.
- No recording, photos or screenshots of people.
- No one enters their own pay. Every number in the tasks is made up.
- The app itself stores nothing. Reload the page between people.

## 8. Standards followed

References, not certifications.

| Part | Standard | Can it be generated without approval? |
|---|---|---|
| Target and tasks | ISO 9241-11:2018, effectiveness and satisfaction | Draft yes; owner approves |
| Pilot as validation | ISO 9001:2015 8.3.4 | Draft yes; owner approves |
| Consent, codes and deletion | Data Privacy Act (RA 10173), DPTM, ISO/IEC 27001:2022 A.5.34 | No; owner approves before inviting anyone |
| Results | ISO 9001:2015 7.5 and 9.1 | No; they come from real sessions |

**Would need rework before an audit:** section 2 is undecided, so there is no approved retention period or contact person (RA 10173, DPTM). There is also no record of who approved this plan (ISO 9001:2015 7.5.2).

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.0.0 | 2026-12-31 | First version |
