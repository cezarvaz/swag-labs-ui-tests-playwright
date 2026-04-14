# swag-labs-ui-tests-playwright

This repository contains an automated UI testing suite for https://www.saucedemo.com/ built with Playwright and TypeScript.

## Stack

- Playwright Test
- TypeScript
- ESLint

## Prerequisites

- Node.js 22.13.0 or newer is recommended
- npm

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Install Playwright browsers:

   ```bash
   npx playwright install
   ```

3. If WebKit is missing native host dependencies on your machine, install them:

   ```bash
   sudo npx playwright install-deps webkit
   ```

## Available Scripts

- `npm test` runs the full suite.
- `npm run test:headed` runs tests in headed mode.
- `npm run test:ui` opens Playwright UI mode.
- `npm run report` opens the last HTML report.
- `npm run lint` checks the codebase with ESLint.
- `npm run lint:fix` applies automatic ESLint fixes where possible.

## Project Structure

```text
.
├── fixtures
├── pages
├── test-data
├── tests
└── utils
```

## Design Notes

- Tests use Playwright locators and web-first assertions.
- Shared fixtures block analytics and other noisy third-party requests with targeted host-based routes.
- Page objects focus on navigation and user actions, while assertions mostly stay in the specs.
- The default project matrix runs `chromium`, `firefox`, and `webkit`.
- Local runs do not retry by default so flaky failures surface immediately; CI keeps retries enabled.

## Coverage

The suite covers the same user-facing flows as the Cypress project:

- login success for all supported demo users
- locked user and required-field validation
- product sorting
- add and remove from cart
- cart persistence after reload
- product details navigation
- checkout validation, success, and cancel flows
- logout

## Verification

The current project was verified with:

- `npm run lint`
- `npm test`

The full Playwright matrix passes on `chromium`, `firefox`, and `webkit`.

## Running a Single Browser Project

```bash
npx playwright test --project=chromium
```
