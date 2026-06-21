# Test Cases

| TC ID | Scenario | Steps | Expected Result |
| :--- | :--- | :--- | :--- |
| TC-001 | Valid login | Enter valid email, password, click login | Redirected to dashboard |
| TC-003 | Invalid email | Enter unregistered email, valid password | Error message displayed |
| TC-004 | Invalid password | Enter valid email, incorrect password | Error message displayed |
| TC-005 | Empty email | Leave email blank, enter password, click login | "Email required" error |
| TC-006 | Empty password | Enter email, leave password blank, click login | "Password required" error |
| TC-007 | Invalid email format | Enter "user-email", click login | "Invalid email" error |
| TC-009 | Password boundary (8 chars) | Enter 8-char password | Login succeeds |
| TC-010 | Password boundary (7 chars) | Enter 7-char password | "Password must be at least 8 chars" error |
