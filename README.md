# Weekness

A small, mobile-first week planner. Each week is shown as seven days with a free-text note per day; swipe or use the arrows to move between weeks, or jump to any date from the calendar. Notes save automatically and sync live across devices.

Weekness is an installable Progressive Web App built with Angular and Firebase. The user interface is in Dutch.

## Features

- **Week view** – Monday to Sunday for one ISO week, with today highlighted. The URL reflects the week (`/2026/50`), so weeks can be bookmarked.
- **Swipe navigation** – swipe between weeks (powered by [Keen Slider](https://keen-slider.io/)) or use the arrows in the header.
- **Calendar** – tap the week title to open a month calendar and jump to any date.
- **Auto-save and live sync** – a day's note is saved when the text field loses focus, and changes made on other devices appear immediately via Firestore snapshot listeners.
- **Light and dark mode** – follows the system preference by default and can be toggled; the choice is remembered.
- **Installable and offline-ready** – web app manifest and Angular service worker.
- **Sign-in** – email and password via Firebase Authentication, with Firebase App Check (reCAPTCHA Enterprise) protecting the backend.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | [Angular 18](https://angular.dev/) (standalone components, signals) |
| UI | [Bootstrap 5](https://getbootstrap.com/), [ng-bootstrap](https://ng-bootstrap.github.io/), [Font Awesome](https://fontawesome.com/) |
| Dates | [Luxon](https://moment.github.io/luxon/) |
| Backend | [Firebase](https://firebase.google.com/): Authentication, Cloud Firestore, App Check, Analytics, Hosting |
| Firebase SDK | [AngularFire](https://github.com/angular/angularfire) |
| Testing | Jasmine with [Web Test Runner](https://modern-web.dev/docs/test-runner/overview/) |
| Linting & formatting | [angular-eslint](https://github.com/angular-eslint/angular-eslint), [Prettier](https://prettier.io/) |
| Package manager | [pnpm](https://pnpm.io/) |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 22
- [pnpm](https://pnpm.io/installation). Any recent version works: pnpm switches to the version pinned in the `packageManager` field of `package.json`.
- Google Chrome, for running the unit tests

### Install and run

```sh
pnpm install
pnpm start
```

The app is served at <http://localhost:4200/>.

> **Note:** out of the box the app talks to the production Firebase project of Weekness. Signing in requires an account in that project, and App Check runs in debug mode during development, which requires the debug token to be registered in the Firebase console. To develop against your own backend, see [Using your own Firebase project](#using-your-own-firebase-project).

### Scripts

| Command | Description |
| --- | --- |
| `pnpm start` | Start the dev server |
| `pnpm build` | Create a production build in `dist/browser` |
| `pnpm build:analyze` | Production build with source maps, opened in `source-map-explorer` |
| `pnpm test` | Run the unit tests in headless Chrome |
| `pnpm lint` | Lint the project |
| `pnpm lint:fix` | Lint and fix what can be fixed automatically |
| `pnpm format` | Format the sources in `src` with Prettier |

Before running a script, pnpm checks whether the installed dependencies match the lockfile and installs them if they don't (`verifyDepsBeforeRun` in [`pnpm-workspace.yaml`](pnpm-workspace.yaml)).

In VS Code, the `ng serve` and `ng test` launch configurations start the matching task and attach the debugger.

## Using your own Firebase project

1. Create a project in the [Firebase console](https://console.firebase.google.com/) and add a web app.
2. Enable **Authentication** with the *Email/Password* provider and add a user. The app has no sign-up screen.
3. Create a **Cloud Firestore** database.
4. Set up **App Check** with reCAPTCHA Enterprise, and register a debug token for local development.
5. In `src/app/app.config.ts`, replace the values passed to `initializeApp` with your web app's config, and replace the reCAPTCHA Enterprise site key.
6. In `.firebaserc`, replace the default project ID with your own.

### Data model

Each day's note is stored as a document in the `days` collection, using the date as document ID:

```jsonc
// days/2026-12-14
{
  "id": "2026-12-14",
  "year": 2026,   // ISO week-numbering year
  "week": 51,     // ISO week number
  "weekDay": 1,   // 1 = Monday … 7 = Sunday
  "content": "…"
}
```

The week view queries `days` on `year` and `week`, ordered by `id`.

### Security rules

`firestore.rules` in this repository denies all access, and the workflow only deploys Hosting, so it never overwrites the rules of the live project. When you use your own project, set rules that allow signed-in users to read and write the `days` collection, and deploy them with `firebase deploy --only firestore`.

## Project structure

```text
src/
├── app/
│   ├── @core/        Shared code: components, services, models, converters, guards, helpers and utilities
│   ├── sign-in/      Sign-in page
│   ├── week/         Week page, week component, and the menu modal with the calendar
│   ├── todo/         To-do page (work in progress, not routed yet)
│   ├── app.config.ts Application providers, including the Firebase configuration
│   └── app.routes.ts Routes: /sign-in and /:year/:week
├── styles/           Global styles and Bootstrap customization
└── index.html
public/               Static assets: icons and the web app manifest
scripts/              Development scripts
```

## CI/CD

[`.github/workflows/build-release.yml`](.github/workflows/build-release.yml) runs on every push and pull request to `main`:

1. **build** – installs dependencies, then runs lint, the unit tests, and the production build. The build output is uploaded as an artifact.
2. **deploy** – only for pushes to `main`: deploys the build to Firebase Hosting with `firebase deploy --only hosting`.

The deploy job runs in the `production` environment and authenticates with a Google Cloud service account. To deploy from a fork, add the service account's JSON key as the `FIREBASE_SERVICE_ACCOUNT` secret of that environment. The service account needs the *Firebase Hosting Admin*, *API Keys Viewer* and *Cloud Run Viewer* roles.

## Contributing

Issues and pull requests are welcome. Before opening a pull request, run:

```sh
pnpm lint
pnpm test
pnpm build
```

The same checks run automatically on every pull request.

## License

[MIT](LICENSE) © Valentijn Baakman
