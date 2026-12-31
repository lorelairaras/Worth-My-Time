# Handover

Where the project stands, for the next person or tool that works on it. Git keeps this file's history.

|                       |                                                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Version               | 1.0.0-rc.1, a release candidate                                                                                       |
| Status                | **Release-ready pending approval.** The owner approves it, outside reviews are open, and GitHub has not tested it yet |
| Last commit before it | `e79186e`, which was live on 2026-12-31                                                                               |
| Scope                 | Locked: [release scope](docs/release-scope_v1.0.0.md)                                                                 |
| Live app              | https://lorelairaras.github.io/Worth-My-Time/                                                                         |

## Start here

1. Read [README.md](README.md), then [CONTRIBUTING.md](CONTRIBUTING.md) for commands, rules, publishing and going back.
2. Run `npm ci`, then `npx playwright install` once, then `npm run check`. It should pass before you change anything. On a busy computer the browser part can run out of time: CONTRIBUTING.md says what to do.
3. Read the [release record](docs/release-record_v1.0.0.md) for test results and known issues.
4. Take work from the [roadmap](docs/roadmap_v1.0.0.md), in its order. Do not add features. The scope is closed.

No keys, accounts or settings are needed to build or test. Publishing needs only push access to the repository.

## Waiting on people

| What                                                                                                               | Who                           |
| ------------------------------------------------------------------------------------------------------------------ | ----------------------------- |
| Approve this release candidate, its version and the four known issues, KI-1 to KI-4                                | Owner                         |
| Confirm the pay rates and method                                                                                   | A payroll professional        |
| Try it with a screen reader and on real phones                                                                     | A person who uses them        |
| Run the pilot, after filling in the five details in the [pilot form](docs/pilot-form_v1.1.2.md)                    | Owner                         |
| Check the Filipino, including the wording changed in this release                                                  | An independent fluent speaker |
| Choose a license, or say that all rights are reserved. Until then nobody else has a stated right to reuse the code | Owner                         |
| Check the 2027 budget when it is signed                                                                            | Owner                         |

## Do not

- Push without the owner's yes. Every push to `main` changes the live app.
- Show old rates with a new date.
- Commit `review-copies/` or `pilot-copies/`. They are private, and git ignores them.
