# Contributing

The scope is closed. Fixes, wording corrections and changes in the law are welcome. For anything else, ask the owner first.

## Commands

| Command                   | What it does                                                                                  |
| ------------------------- | --------------------------------------------------------------------------------------------- |
| `npm run dev`             | Opens the app while you work on it                                                            |
| `npm test`                | Tests the calculations, form and words                                                        |
| `npm run test:e2e`        | Tests the built app in browsers. Run `npm run build` first, and `npx playwright install` once |
| `npm run format`          | Tidies the code's layout                                                                      |
| `npm run check`           | Runs everything GitHub checks, except the package audit. Needs `npx playwright install` once  |
| `npm run brand -- X.Y.Z`  | Prints the brand sheet to `docs/` with that version                                           |
| `npm run preview-picture` | Redraws the picture shown with shared links                                                   |

On a busy computer, browser tests can run out of time. Try `npm run test:e2e -- --workers=2 --timeout=120000`.

## Where a change goes

| To change                                | Edit                                                                                            |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------- |
| A rate or pay rule                       | `src/engine/rules.ts`, its tests and the rules register, together. Follow the yearly rate check |
| Any words                                | `en.ts` **and** `fil.ts` in `src/text`. The build stops if one is missing                       |
| What search results and shared links say | `first-page.ts`, and `title` and `how` in `src/text/en.ts`                                      |
| A color, size or space                   | `src/ui/styles/tokens.css`                                                                      |
| A button, box or table                   | `src/ui/components`, so every screen changes together                                           |
| A field in the form                      | `src/form/fields.ts`                                                                            |
| The README scenarios                     | `tests/unit/scenarios.test.ts` and `README.md`, together                                        |

`engine`, `form` and `text` never import from `ui`, and `engine` imports from none of the others. `npm run lint` checks this.

## Rules

- Write commits as [Conventional Commits](https://www.conventionalcommits.org/), such as `fix: correct the travel total`.
- Run `npm run check` before you push.
- Never commit real salaries, names, passwords or keys.
- Use simple words, in the app and in comments.
- For a release, set the version in `package.json` with `npm version X.Y.Z --no-git-tag-version`, add it to [CHANGELOG.md](CHANGELOG.md), and tag the commit once its checks pass.
- When a package is added to the app itself, add its name to `shipped` in `vite.config.ts`, so its license is published too.

**Documents.** Files in `docs/` carry their version in the filename. For each edit, make a new file, add a line to its changelog, move the old file to `docs/superseded/` and update the [index](docs/README.md). Files outside `docs/`, and README files, keep their names. Git keeps their history.

## Publishing

Every push to `main` changes the live app once all checks pass. GitHub publishes the exact files it tested.

- **First time only:** open Settings, then Pages, and set Source to "GitHub Actions". "Deploy from a branch" shows a blank page.
- **To publish again without a change:** open Actions, then CI, and choose "Run workflow".
- **To go back to an earlier version:** run `git revert <commit>` for each bad commit, newest first, then `npm run check`, and push. GitHub tests and publishes the result. Never force a push. People lose nothing, because the app stores nothing. Going back to `e79186e` also brings back a slow test that can run out of time: keep the newer `tests/unit/engine.test.ts`, or run the checks again.
- **After every publish:** open the live app, change a number in each job, and switch to Filipino and dark.
- **To take the app down:** open Settings, then Pages, and choose "Unpublish site". The next push would put it back, so also open Actions, then CI, and choose "Disable workflow". That stops the checks too.

`dist/` also works on any other static host. If the address changes, change it in `first-page.ts` and the README too. GitHub Pages cannot set headers, so other sites can show the app inside their own page. On a host that can, add `frame-ancestors 'none'`.
