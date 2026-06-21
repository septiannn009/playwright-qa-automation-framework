# Playwright QA Automation Framework

A production-grade, scalable automation framework built with Playwright, TypeScript, and the Page Object Model (POM) pattern. This framework emphasizes reliability, maintainability, and advanced testing techniques like Visual Regression and API Mocking.

---

## 🏗️ Architecture Overview

The framework follows a modular design to ensure separation of concerns between test logic, page interactions, and utilities.

```mermaid
graph TD
    A[Test Suite] --> B[Page Objects]
    A --> C[API Clients]
    B --> D[Locators/Actions]
    C --> E[API Endpoints]
    A --> F[Visual Regression]
    A --> G[API Mocking]
```

---

## 🚀 Features Matrix

| Feature | Implementation | Purpose |
| :--- | :--- | :--- |
| **Page Object Model** | Modular POM & BasePage | Maintainable UI interactions |
| **Visual Regression** | Playwright `toHaveScreenshot` | UI stability & UI consistency |
| **API Mocking** | `page.route()` | Backend-independent testing |
| **API Chaining** | Playwright API Request | End-to-end API validation |
| **Test Runner** | Playwright Test | Parallel execution & reporting |
| **Reporting** | Allure & HTML | Failure analysis & advanced metrics |

---

## 📂 Folder Structure

```text
├── api/             # API client implementations
├── pages/           # Page Object Model classes
├── tests/           # Test specifications
│   ├── mocking/     # API mocking examples
│   └── visual/      # Visual regression tests
├── utils/           # Shared helper functions
├── playwright.config.ts # Framework configuration
└── package.json     # Dependencies & scripts
```

---

## ⚙️ Installation Guide

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

---

## 🏃 Test Execution Guide

* **Run all tests:**
  ```bash
  npx playwright test
  ```
* **Run specific tests:**
  ```bash
  npx playwright test tests/visual/
  ```
* **View report:**
  ```bash
  npx playwright show-report
  ```

---

## 📸 Visual Testing

Implemented component-level visual regression to ensure UI consistency.
* **Config:** `scale: 'css'`, `animations: 'disabled'`, `maxDiffPixelRatio: 0.02`.
* **Baseline Update:** 
  ```bash
  npx playwright test tests/visual --update-snapshots
  ```

---

## 🌐 API Mocking

Demonstrates intercepting network requests to decouple frontend testing from backend availability.
* **Feature:** UI-to-API integration mocking.
* **Approach:** Uses `page.route()` to fulfill requests with mock JSON responses.

---

## 🚀 CI/CD Integration

The framework is configured for GitHub Actions:
* **Workflow:** Automated testing on push/pull requests.
* **Artifacts:** Playwright traces and reports uploaded on failure.

---

## 📊 Allure Reporting

Allure provides enhanced visibility into test results.

* **Generate report:**
  ```bash
  npx allure generate allure-results -o allure-report --clean
  ```
* **View report:**
  ```bash
  npx allure open allure-report
  ```

---

## 🔗 API Chaining

Demonstrates testing flows that span multiple API interactions.
* **Feature:** Secure session management & protected endpoint validation.
* **Approach:** Uses `request` context for chained calls and response validation.

---

## 🗺️ Roadmap & Updates

- [x] Add Allure Reporting for better metrics.
- [x] Implement BasePage pattern for centralized logic.
- [x] Implement API chaining test.
- [ ] Integrate with Docker for cross-platform visual consistency.
- [ ] Extend API coverage for full backend validation.
