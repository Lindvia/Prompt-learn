import { test, expect } from '@playwright/test';
import { HomePage } from './page-objects/HomePage';

test.describe('About page navigation', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.goto();
  });

  test('opens About page from Navigation Menu and shows welcome text', async () => {
    await home.clickNavigationMenu();
    await home.clickAboutTab();
    const text = await home.getAboutHeadingText();
    expect(text).toBe('Welcome to the About Page');
  });
});
