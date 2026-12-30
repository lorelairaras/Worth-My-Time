# Worth My Time PH

Compare two jobs in the Philippines by what you keep and the hours they take. The app works out take-home pay, takes off work costs, counts travel as time, and shows the salary or number of onsite days that would make an offer worth it.

![The offer form beside the answer, with a month drawn as one block per hour](docs/images/desktop_v1.0.0.png)

**Status:** working, not yet launched. The rates come from published sources, and the rules register says how each was checked. No payroll professional has reviewed them. The example offers are made up.

## Run it

Needs Node 22 or newer.

```sh
npm ci
npm run dev
```

If Windows PowerShell blocks `npm`, type `npm.cmd` instead.

| Command            | What it does                                                                  |
| ------------------ | ----------------------------------------------------------------------------- |
| `npm run build`    | Checks types and writes the static site to `dist/`                            |
| `npm test`         | Payroll, form and wording tests                                               |
| `npm run test:e2e` | Browser tests against the built site. Run `npx playwright install` once first |
| `npm run check`    | Everything CI checks except the package audit                                 |

## Where things are

| Folder       | Contents                                                           |
| ------------ | ------------------------------------------------------------------ |
| `src/engine` | Payroll rules and calculations. No interface code, no dependencies |
| `src/form`   | Fields, limits and validation                                      |
| `src/ui`     | Screens, charts, wording and styles                                |
| `tests`      | Unit tests and browser tests                                       |

- [Product specification](docs/product-spec_v1.1.0.md): scope, architecture, design and launch steps
- [Payroll rules register](docs/rules-register_v1.1.0.md): every rate, its source and how it was checked
- [Payroll review pack](docs/payroll-review-pack_v1.2.2.md): 13 cases and 11 questions for a payroll professional
- [Pilot plan](docs/pilot-plan_v1.1.3.md): how to test the app with 10 job seekers, with a session script and form
- [QA record](docs/qa-record_v1.2.0.md): what was tested, what was found and what is still open

## Privacy

There is no account, storage, analytics or server. The built page carries a security policy that stops scripts from opening connections, and a browser test checks it.

## Hosting

`dist/` works on any static host and in a subfolder. Add a `frame-ancestors 'none'` header at the host, because a page cannot set that for itself.

## Contributing

Use [Conventional Commits](https://www.conventionalcommits.org/). Changing a rate means updating the rules register, `src/engine/rules.ts` and the tests together. Documents in `docs/` are versioned by filename: make a new file for each edit and keep the old one.

Archivo is used under the SIL Open Font License 1.1.
