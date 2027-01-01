# Changelog

What changed in the app. Documents in `docs/` keep their own changelogs.
Versions follow [Semantic Versioning](https://semver.org/).

## [1.0.0-rc.2] - 2027-01-01

### Added

- A clearer title and description for search results, and a picture of Sulit for shared links.
- A short explanation that shows while the app loads, and when scripts are off.

## [1.0.0-rc.1] - 2027-01-01

The first release candidate. No one needs to change anything: files saved earlier still open.

### Changed

- After saving a file, the app asks people to check their downloads. It cannot see whether a download finished.
- An edited message is kept when a file is opened.
- The minimum version of Node is now 22.13, which the tools already needed.

### Fixed

- The printed page no longer puts the answer on top of the note below it.
- A message never asks for less pay alone.
- The monthly difference matches the two amounts shown. It could be ₱1 off. A gap under ₱1 still shows its centavos.
- A shared summary says when a job costs more than it pays, and never shows an endless percentage.
- "Try" always moves the pay slider to the suggested pay.
- Adding a signing bonus no longer restarts the sliders.
- Messages about a file go away when the numbers change.
- A saved file with a number typed far too long can be opened again.
- 13th month pay stays when only the workdays need fixing, except for daily pay.
- Clearer help for hybrid work with one workday, and for too much paid leave.
- Going back keeps the chosen language and colors in the address.
- One slow test could stop a publish at random.

### Added

- License notices for the packages inside the published app.

## Before versions

Published on 2026-12-31 without a version number.

- `e79186e` corrects suggested pay for daily-paid work of five days a month or fewer.
- Everything in the scope, R1 to R17, was added before this.
