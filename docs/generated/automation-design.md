# Automation Design

## POM Methods Needed
- `LoginPage.login(email, password)`
- `LoginPage.getEmailError()`
- `LoginPage.getPasswordError()`
- `LoginPage.isDashboardVisible()`

## Test Data
- `validCredentials`: {email, password}
- `invalidEmailFormat`: {email, password}
- `boundaryPassword`: {email, password}

## Playwright Skeleton
```typescript
test('TC-001: Valid login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(validData.email, validData.password);
  await expect(page).toHaveURL(/.*dashboard/);
});
```
