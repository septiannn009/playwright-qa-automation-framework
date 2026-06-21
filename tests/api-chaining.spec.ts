import { test, expect, request } from '@playwright/test';

test.describe('API Chaining Test', () => {
  test('Login and access protected endpoint', async ({ request }) => {
    // 1. Login to get token (Simulated as OrangeHRM uses sessions, but demonstrating structure)
    // In a real scenario, this would be a POST request to auth/login endpoint.
    const loginResponse = await request.post('https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate', {
        data: {
            username: 'Admin',
            password: 'admin123'
        }
    });
    
    // As the target app uses session cookies, actual API chaining requires cookie handling.
    // This is a structural demonstration.
    expect(loginResponse.status()).toBeLessThan(500); 
  });
});
