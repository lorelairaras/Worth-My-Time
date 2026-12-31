# Pilot plan: 10 job seekers

**Version:** v1.1.4
**Date:** 2026-12-31
**Status:** Draft. The owner makes the decisions in section 2 first. Nobody has been contacted
**Use with:** the [session script](pilot-script_v1.1.4.md) and the [feedback form](pilot-form_v1.1.2.md)

## 1. What we want to learn

Can a job seeker use the app without help, and explain both what an offer pays and what it costs in time?

**Target:** at least 8 of 10 people pass Task 1.

### The pass rule

This is the only scoring rule. The script follows it. A person passes when all four are true:

1. They got no help from the start of Task 1 until they had explained both money and time.
2. The answer on their screen says the new offer leaves **more** each month and pays **less** per hour.
3. They say, in their own words, that the new offer leaves more money each month.
4. They say, in their own words, that it takes more time, or pays less for each hour.

| Situation | Score |
|---|---|
| A typing slip changes the amounts, but not "more each month" or "less per hour" | Still passes. Record the slip |
| A typing slip changes either direction, and they do not notice it themselves | Does not pass |
| They notice and fix a slip themselves | Still passes |
| They explain money or time only after the script's two set questions | Still passes. Mark it "asked" |
| They only read the sentence aloud, even after "What does that mean for you?" | Does not pass |
| They choose either job, or cannot choose | Makes no difference. There is no right choice |

Tasks 2 to 4 are recorded but do not count towards the target.

**What 8 of 10 can tell us:** it shows whether the app is badly confusing. It does not prove that 80% of job seekers will manage. With 10 people, a result of 8 fits a true rate anywhere from about 49% to 94% (95% Wilson interval).

## 2. Decisions for the owner

| Decision | Suggestion |
|---|---|
| Who runs the sessions | Someone who did not design the app, if possible. People are kinder to its maker |
| Thank-you gift, and how much | A small one, the same for everyone, given even if they stop early |
| Where notes are kept | Computer notes in a private folder outside this repository. Paper forms in a locked drawer or box, shredded by the same date as the session notes |
| How long notes are kept | Two fixed dates, written on the form before the first session. For example, names, contact details, messages and calendar entries within 30 days of the first session, and session notes within 90 days. If the pilot runs longer, delete the earlier notes on time anyway |
| Who can see the notes | Only the person running the sessions and the owner |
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

Leave out close family, people who work in payroll, and anyone who reports to the owner. Never ask what a person earns.

**Ask these when inviting, before booking.** Say this first: "I have nine short questions, to choose a mix of people. The first three need an answer; you can skip the rest. If you take part, I keep your answers with your session notes, in a private folder, until the date on the form. If you do not take part, I delete them within a week."

- [ ] Are you 18 or older? *Must be yes*
- [ ] Have you seen this app before? *Must be no*
- [ ] Do you work in payroll? *Must be no*
- [ ] Do you travel more than one hour a day for work?
- [ ] Have you looked at a job offer in the past year?
- [ ] Which phone do you use most?
- [ ] Do you work outside Metro Manila?
- [ ] Would you describe your pay as near the minimum wage? *Do not ask for an amount*
- [ ] Do you rarely use spreadsheets or finance apps?

Keep a tally of the mix. Store the answers under the person's code, not their name. Within a week, delete the answers and contact details of anyone who is not booked, does not come or does not agree to take part.

People who use a screen reader or large text are welcome. The separate screen-reader check in the specification still needs doing.

## 4. How to run it before the app is online

The app has no address yet, so each session uses **the owner's phone or laptop**, in person. Nothing needs to be published.

**On a phone.** The computer and phone share a private Wi-Fi or hotspot. On the computer, run these in the project folder. `npm.cmd` is used because Windows can block plain `npm` in PowerShell:

```powershell
npm.cmd run build
```

```powershell
ipconfig
```

Find "IPv4 Address" under the Wi-Fi heading. Use it in place of `192.168.1.10` below, so that the app is shared on the Wi-Fi only:

```powershell
npm.cmd run preview -- --host 192.168.1.10
```

On the phone, turn off mobile data and any VPN, then open the "Network" address it prints. Windows may ask about its firewall. Allow it only on a network you trust. Windows can label a home Wi-Fi "Public", so check the label if the phone cannot connect. Other devices on that Wi-Fi can open the page while it runs, so do not use public Wi-Fi. Press Ctrl+C after the session to stop it.

This connection is not encrypted, so the phone's browser will refuse "Copy text" in Task 4. That is caused by the test setup, not the app. **Tried on 2026-12-31:** the owner opened the app on their phone over Wi-Fi and reported that it works. The phone model, browser and tasks tried were not recorded, and this does not replace the rehearsal or the real-device checks in the specification.

**On a laptop.** Run the same commands without `-- --host` and the address, and open the "Local" address.

Use a phone for at least 7 of the 10 sessions, because the layout is tightest there.

## 5. Schedule

| Step | Sessions | Purpose |
|---|---|---|
| Rehearsal | 1, not counted | Test the phone setup, the timing and the wording |
| First group | 5 | Find the big problems |
| Pause | None | Read the notes before going on |
| Second group | 5 | Finish the count |

A session is planned for 30 minutes. Tasks may run over, so book 45 and check the timing in the rehearsal. Leave 15 minutes between them for notes.

**At the pause:** if three or more of the first five do not pass, stop, because 8 of 10 is no longer possible. Fix the causes, then start the count again with 10 new people. Apply the same rule at any later point once three people have not passed. Do not change the app in the middle of a count.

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
| 8 to 10 pass, and nothing needs fixing before launch | Pilot passed |
| 8 to 10 pass, but a level 1 problem, or a level 2 problem that two or more people had, remains | Fix it, then check the fix with 3 new people |
| 5 to 7 pass | Fix the main causes, then test with 10 new people |
| 0 to 4 pass | Rethink the form or the answer before testing again |

Passing the pilot does not replace the payroll review, the screen-reader check or the choice of host.

| Person | Device | Task 1: no help | Task 1: right direction on screen | Task 1: money, unasked or asked | Task 1: time, unasked or asked | Pass | Task 2 | Task 3 | Task 4 | Problems, with level |
|---|---|---|---|---|---|---|---|---|---|---|
| P01 | | | | | | | | | | |
| P02 | | | | | | | | | | |
| P03 | | | | | | | | | | |
| P04 | | | | | | | | | | |
| P05 | | | | | | | | | | |
| P06 | | | | | | | | | | |
| P07 | | | | | | | | | | |
| P08 | | | | | | | | | | |
| P09 | | | | | | | | | | |
| P10 | | | | | | | | | | |

**Keep the filled-in table out of this repository.** Publish only totals and problems, with no quotes that could identify someone.

## 7. Privacy

- Notes use codes, P01 to P10. The list that links codes to names is a separate file and is deleted first.
- No recording, photos or screenshots of people.
- People are told what is written down, who sees it, where it is kept and when it is deleted.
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

**Would need legal advice:** whether the owner must appoint or register a data protection officer for a study this small, and whether confirming an age counts as sensitive personal information under RA 10173. Neither is settled here.

**Would need rework before an audit:** section 2 is undecided, so there is no approved retention period or contact person (RA 10173, DPTM). There is also no record of who approved this plan (ISO 9001:2015 7.5.2).

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.1.4 | 2026-12-31 | Links to the current session script |
| v1.1.3 | 2026-12-31 | Records that the owner opened the app on a phone, and shares it on the Wi-Fi address only |
| v1.1.2 | 2026-12-31 | Covers storing and shredding paper forms |
| v1.1.1 | 2026-12-31 | Says what happens to the answers given when inviting people |
| v1.1.0 | 2026-12-31 | One pass rule, a screening checklist, fixed deletion dates, working Windows commands and a clearer result table |
| v1.0.0 | 2026-12-31 | First version |
