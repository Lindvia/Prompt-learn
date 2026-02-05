import { Page, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://qaplayground.dev/');
    // Wait for a navigation anchor that indicates the SPA has rendered
    const nav = this.page.getByRole('navigation');
    if (await nav.count() > 0) {
      await expect(nav.first()).toBeVisible({ timeout: 10_000 });
      return;
    }
    // fallback: wait for the Navigation Menu button
    const navBtn = this.page.getByRole('button', { name: /^Navigation Menu$/i });
    await expect(navBtn.first()).toBeVisible({ timeout: 10_000 });
  }

  async clickNavigationMenu() {
    const navBtn = this.page.getByRole('button', { name: /^Navigation Menu$/i });
    if (await navBtn.count() > 0) {
      await expect(navBtn.first()).toBeVisible({ timeout: 5_000 });
      await navBtn.first().click();
      return;
    }
    await this.page.getByText('Navigation Menu').click();
  }

  async clickAboutTab() {
    const about = this.page.getByRole('link', { name: /^About$/i });
    if (await about.count() > 0) {
      await expect(about.first()).toBeVisible({ timeout: 5_000 });
      await about.first().click();
      return;
    }
    const byText = this.page.getByText('About');
    await expect(byText.first()).toBeVisible({ timeout: 5_000 });
    await byText.first().click();
  }

  async hasMenuItem(name: string): Promise<boolean> {
    if (!name) return false;
    const locator = this.page.getByRole('link', { name });
    return (await locator.count()) > 0;
  }

  async hasVisibleMenuItem(name: string): Promise<boolean> {
    if (!name) return false;
    const locator = this.page.getByRole('link', { name });
    if ((await locator.count()) === 0) return false;
    return await locator.first().isVisible();
  }

  async isAboutHeadingVisible(): Promise<boolean> {
    const locator = this.page.getByRole('heading', { name: /Welcome to the about page/i });
    if ((await locator.count()) === 0) return false;
    return await locator.first().isVisible();
  }

  async getAboutHeadingText(): Promise<string> {
    const heading = this.page.getByRole('heading', { name: /welcome to the about page/i });
    await expect(heading.first()).toBeVisible({ timeout: 10_000 });
    const text = (await heading.first().textContent()) ?? '';
    return text.trim();
  }

  // --- Navigation helpers for regression tests ---
  async openNavigationMenu(): Promise<void> {
    const navButton = this.page.getByRole('button', { name: /^Navigation Menu$/i });
    if (await navButton.count() > 0) {
      await expect(navButton.first()).toBeVisible({ timeout: 5_000 });
      await navButton.first().click();
      return;
    }
    await this.page.getByText('Navigation Menu').click();
  }

  async clickNavLink(name: string): Promise<void> {
    const link = this.page.getByRole('link', { name });
    await expect(link.first()).toBeVisible({ timeout: 5_000 });
    await link.first().click();
  }

  async getNavLinkHrefs(): Promise<Record<string,string>> {
    const links = this.page.getByRole('navigation').locator('a');
    const count = await links.count();
    const map: Record<string,string> = {};
    for (let i = 0; i < count; i++) {
      const locator = links.nth(i);
      const text = (await locator.textContent())?.trim() ?? `link-${i}`;
      const href = (await locator.getAttribute('href')) ?? '';
      map[text] = href;
    }
    return map;
  }
}
