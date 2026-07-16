import { test, expect } from '@playwright/test';

// This test block automatically inherits the authenticated state configured in playwright.config.ts
test.describe('Secure User Dashboard', () => {

  test('should load the dashboard successfully using saved auth state', async ({ page }) => {
    // Navigate to a dummy secure dashboard URL
    await page.goto('/dashboard');

    // Verify the page has successfully bypassed the MFA screen due to storageState
    const welcomeMessage = page.locator('#welcome-message');
    await expect(welcomeMessage).toBeVisible();
    await expect(welcomeMessage).toContainText('Welcome back, automated user!');
  });

  test('should allow user to navigate to profile settings', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Click on the profile navigation link
    await page.click('nav >> text=Profile');
    
    // Validate we are on the profile page without being prompted for MFA again
    await expect(page).toHaveURL(/.*profile/);
    await expect(page.locator('h1')).toHaveText('Profile Settings');
  });
});
