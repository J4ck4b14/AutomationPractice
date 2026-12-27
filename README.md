# Automation Practice

[![Automation CI](https://github.com/J4ck4b14/AutomationPractice/actions/workflows/automation-ci.yml/badge.svg)](https://github.com/J4ck4b14/AutomationPractice/actions/workflows/automation-ci.yml)

A collection of hands-on exercises in software testing, automation and continuous integration. Each exercise is a small, independently runnable project focused on a different part of the testing workflow.

## Exercises

| Project | Focus | Technologies |
| --- | --- | --- |
| [01 — Test runner and reporting](AutomationPractice_01) | Asynchronous test execution, result aggregation, retries, JSON reporting and unit tests | JavaScript, Node.js, `node:test` |
| [02 — Browser automation](AutomationPractice_02) | End-to-end tests, page objects, fixtures and TypeScript type checking | TypeScript, Playwright |

## Running locally

Requires Node.js 24 and npm. Run each exercise from its own directory.

### 01 — Test runner

```sh
cd AutomationPractice_01
npm ci
npm run validate
```

Run the unit tests separately with `npm test`, or execute the simulated test runner with `npm run automation`. The runner writes its report to `test_results.json`.

### 02 — Browser automation

```sh
cd AutomationPractice_02
npm ci
npx playwright install
npm run type-check
npm test
```

The browser tests use the public Sauce Demo site and therefore require network access. To inspect the HTML report after running the tests:

```sh
npx playwright show-report
```

## Continuous integration

The [Automation CI workflow](.github/workflows/automation-ci.yml) runs on pushes and pull requests using two independent Ubuntu jobs:

- **Validate:** install dependencies, run the Node.js unit tests and execute the test runner.
- **Playwright:** install dependencies, check TypeScript types, install browsers and run the end-to-end tests.

JSON and Playwright HTML reports are uploaded as workflow artifacts for seven days. See [Actions](https://github.com/J4ck4b14/AutomationPractice/actions) for execution history and downloadable reports.

This repository is a learning project and will grow as new automation exercises are added.
