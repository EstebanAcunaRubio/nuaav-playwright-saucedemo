# Playwright E2E Automation Suite — SauceDemo

Automated End-to-End (E2E) test suite built with **Playwright** and **TypeScript** targeting [SauceDemo](https://www.saucedemo.com).

## Prerequisites

- **Node.js**: v18 or higher (v20+ recommended)
- **npm**: v9 or higher

### Setup & Installation

1. Install project dependencies:

    npm install

2. Install Playwright browsers (Chromium & Firefox):

    npx playwright install --with-deps

## Running Tests

### Run all tests (Chromium & Firefox in parallel)

    npx playwright test

Expected output:

    Running 15 tests using 6 workers
      15 passed (36.8s)

### Run a specific test file

    npx playwright test tests/e2e-purchase.spec.ts

### Run a specific test by name

    npx playwright test -g "should complete a full end-to-end purchase flow"

### Run tests in headed mode (visible browser)

    npx playwright test --headed

## Viewing the HTML Report

After a test run completes, open the interactive HTML report with:

    npx playwright show-report

## Timeout Justifications

- **Global Test Timeout (`30_000` ms):** Kept at 30 seconds because SauceDemo is a fast, lightweight storefront where standard E2E flows complete in under 10 seconds.
- **Assertion Timeout (`5_000` ms):** Kept at 5 seconds so UI updates (such as cart badge increments and error messages) fail quickly without masking real latency issues.
- **Retries (`process.env.CI ? 1 : 0`):** Configured to 1 retry in CI to handle transient network delays while providing immediate feedback (`0` retries) during local development.

## Design Decisions

The test suite follows the **Page Object Model (POM)** pattern (`LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`) to keep UI locators (`data-test` attributes) separated from test logic and simplify maintenance. Page objects are injected cleanly into tests using a custom `test.extend` fixture (`fixtures/baseTest.ts`) to avoid repetitive instantiation. To support fast parallel execution (`fullyParallel: true`), authentication is handled once in `tests/auth.setup.ts` and reused via `storageState`, while negative login scenarios explicitly clear browser cookies to guarantee test isolation. Given the time constraint for a Mid-level scope, effort was focused on core business flows (authentication, cart operations, price sorting, and checkout validation) rather than optional Lead-level tasks.