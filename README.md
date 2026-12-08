# Grocery Playwright JS

Playwright automation tests written in JavaScript for the 7rmart grocery application.

The project uses the Page Object Model (POM), reusable Playwright fixtures, JSON test data, and GitHub Actions CI.

## Features

- Login validation for valid and invalid credentials
- Home-page logout verification
- Admin-user creation and search
- Chromium, Firefox, and WebKit test projects
- HTML test reports
- Failure screenshots
- Random admin-user test data
- GitHub Actions workflow

## Prerequisites

- Node.js 18 or later
- npm
- Access to the grocery application
- Valid application credentials

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/DEVIASOK/Grocery_Playwright_JS.git
cd Grocery_Playwright_JS
npm ci
npx playwright install --with-deps
```

## Environment Configuration

Create a `.env` file from the example:

```bash
copy .env.example .env
```

On macOS or Linux:

```bash
cp .env.example .env
```

Update `.env` with the target application details:

```env
BASE_URL=your_application_url
ADMIN_USERNAME=your_username
ADMIN_PASSWORD=your_password
```

Do not commit `.env` or real credentials.

## Running Tests

Run the complete test suite:

```bash
npx playwright test
```

Run one test file:

```bash
npx playwright test tests/loginTest.spec.js
npx playwright test tests/homeTest.spec.js
npx playwright test tests/adminUsersTest.spec.js
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Open the HTML report:

```bash
npx playwright show-report
```

## Project Structure

```text
.
|-- .github/workflows/       # GitHub Actions workflow
|-- data/
|   `-- loginData.json       # Invalid login test data
|-- fixtures/
|   `-- baseFixture.js       # Custom Playwright fixtures
|-- pages/
|   |-- loginPage.js         # Login page objects
|   |-- homePage.js          # Home page objects
|   `-- adminUsersPage.js    # Admin users page objects
|-- tests/
|   |-- loginTest.spec.js
|   |-- homeTest.spec.js
|   `-- adminUsersTest.spec.js
|-- utils/
|   |-- randomDataUtility.js
|   `-- screenshotUtility.js
|-- playwright.config.js
|-- package.json
|-- .env.example
`-- README.md
```

## Test Coverage

### Login tests

- Login with valid credentials
- Login with invalid credentials
- Login with an invalid username
- Login with multiple invalid passwords

### Home tests

- Logout successfully
- Return to the login page after logout

### Admin-user tests

- Create a new admin user
- Search for the newly created admin user

The admin-user tests run serially because the search test depends on the admin created by the preceding test.

## Page Object Model

Page classes separate locators and page actions from test logic:

- `LoginPage` handles username, password, login, and title verification.
- `HomePage` handles dashboard verification, profile logout, and module navigation.
- `AdminUsersPage` handles admin creation, user-type selection, search, and result verification.

Custom fixtures in `fixtures/baseFixture.js` expose `loginPage`, `homePage`, `adminUsersPage`, and `loginData` to tests.

## Test Data and Utilities

- `data/loginData.json` contains invalid login credentials and password combinations.
- `utils/randomDataUtility.js` generates unique usernames and passwords using the current timestamp.
- `utils/screenshotUtility.js` captures full-page screenshots after test failures.

## Playwright Configuration

The Playwright configuration:

- Uses `./tests` as the test directory
- Runs files in parallel by default
- Runs Chromium, Firefox, and WebKit
- Uses the HTML reporter
- Uses `BASE_URL` as the Playwright base URL
- Captures traces on the first retry
- Uses two retries and one worker in CI
- Prohibits `test.only` in CI

## GitHub Actions

The workflow in `.github/workflows/playwright.yml` runs:

- On pushes to `main` or `master`
- On pull requests targeting `main` or `master`

The workflow checks out the repository, sets up the Node.js LTS version, installs dependencies and browsers, runs all Playwright tests, and uploads `playwright-report/` as an artifact for 30 days.

Configure `BASE_URL`, `ADMIN_USERNAME`, and `ADMIN_PASSWORD` as repository secrets or variables as required by the target application before running tests in GitHub Actions.

## Troubleshooting

- If a browser is missing, run `npx playwright install --with-deps`.
- If the application is unavailable, verify `BASE_URL` and `.env`.
- If login tests fail, verify `ADMIN_USERNAME` and `ADMIN_PASSWORD`.
- Open `playwright-report/index.html` or run `npx playwright show-report` to inspect failed tests.
- Review trace and failure screenshots for test diagnostics.
