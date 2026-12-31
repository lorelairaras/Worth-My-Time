# Worth My Time PH

Compare two jobs in the Philippines by what you keep and the hours they take. The app works out take-home pay, takes off work costs, counts travel as time, and shows the salary or number of onsite days that would make an offer worth it.

![The offer form beside the answer. Sulit, a sun with a clock face, drives a jeepney with a sign that says Tiring](docs/images/desktop_v2.0.0.png)

- **Kinds of work:** private, minimum wage, daily paid, government and freelance
- **Pay and benefits:** 13th and 14th month, bonuses, allowances, night pay, paid leave, HMO, signing bonus, and items you add yourself
- **What to ask for:** the pay or onsite days that would match your current job, and a ready message to a recruiter or manager
- **For everyone:** English and Filipino, light and dark, keyboard and screen reader support, phones and large text
- **Private:** no account, no ads, and nothing kept unless you save a file on your own device

**Status:** working, early version. The rates come from published sources, and the rules register says how each was checked. No payroll professional has reviewed them. The example offers are made up.

## Run it

Needs Node 22 or newer.

```sh
npm ci
npm run dev
```

If Windows PowerShell blocks `npm`, type `npm.cmd` instead.

| Command                  | What it does                                                                  |
| ------------------------ | ----------------------------------------------------------------------------- |
| `npm run build`          | Checks types and writes the static site to `dist/`                            |
| `npm test`               | Payroll, form and wording tests                                               |
| `npm run test:e2e`       | Browser tests against the built site. Run `npx playwright install` once first |
| `npm run check`          | Everything CI checks except the package audit                                 |
| `npm run brand -- 1.1.0` | Prints the brand sheet to `docs/` with that version                           |

## Where things are

| Folder              | Contents                                                           |
| ------------------- | ------------------------------------------------------------------ |
| `src/engine`        | Payroll rules and calculations. No interface code, no dependencies |
| `src/form`          | Fields, limits, checks and saved files                             |
| `src/text`          | Every word in the app, one file for each language                  |
| `src/ui`            | Screens and charts                                                 |
| `src/ui/components` | The standard buttons, boxes, rows and tables that screens share    |
| `src/ui/scenes`     | The picture for each place of work                                 |
| `src/ui/styles`     | Colors, sizes and layout. Colors are all in `tokens.css`           |
| `brand`             | The brand sheet's source                                           |
| `tests`             | Unit tests and browser tests                                       |

- [Product specification](docs/product-spec_v2.2.0.md): the locked scope, architecture, design and launch steps
- [Brand sheet](docs/brand-sheet_v1.1.0.pdf): Sulit, the logo and the colors
- [Payroll rules register](docs/rules-register_v1.2.0.md): every rate, its source and how it was checked
- [Yearly rate check](docs/yearly-rate-check_v1.0.0.md): what to confirm for 2027 and each year after
- [Payroll review pack](docs/payroll-review-pack_v1.2.3.md): 13 cases and 11 questions for a payroll professional, with [a second pack](docs/payroll-review-pack-2_v1.0.1.md) for the other kinds of work
- [Pilot plan](docs/pilot-plan_v1.1.4.md): how to test the app with 10 job seekers, with a session script and form
- [QA record](docs/qa-record_v2.2.0.md): what was tested, what was found and what is still open

## Privacy

There is no account, ads, storage or analytics, and no server receives what people type. GitHub, which hosts the page, records visitors' IP addresses for security. Language and colors are kept in the page address, and pay never is. The built page carries a security policy that stops scripts from opening connections, and a browser test checks it.

## Hosting

The app is set up for GitHub Pages, at <https://lorelairaras.github.io/Worth-My-Time/>. With the setting below, every push to `main` is published once all checks pass.

1. **Before pushing,** open Settings, then Pages, and set Source to "GitHub Actions". "Deploy from a branch" shows a blank page, because it publishes the source code without waiting for the checks.
2. Push to `main`, or open Actions, then CI, and choose "Run workflow".

To take the app down, open Settings, then Pages, and choose "Unpublish site". The next push would put it back, so also open Actions, then CI, and choose "Disable workflow" from the menu. That stops the checks too, until you enable it again.

`dist/` also works on any other static host, in a subfolder or not. GitHub Pages cannot set headers, so other sites can show the app inside their own page. On a host that can, add `frame-ancestors 'none'`.

## Contributing

Use [Conventional Commits](https://www.conventionalcommits.org/). Every new phrase goes in both files in `src/text`, or the build stops. Changing a rate means updating the rules register, `src/engine/rules.ts` and the tests together. Documents in `docs/` are versioned by filename: make a new file for each edit, and move the old one to `docs/superseded/`.

Archivo and Baloo 2 are used under the SIL Open Font License 1.1.
