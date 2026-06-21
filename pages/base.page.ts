import { Page, expect } from '@playwright/test';

/**
 * BasePage Class
 * Berisi logika umum yang digunakan oleh semua Page Objects.
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigasi ke URL tertentu.
   */
  async navigate(url: string) {
    await this.page.goto(url);
  }

  /**
   * Menunggu elemen loader menghilang (asumsi umum loader class).
   */
  async waitForLoader(loaderSelector: string = '.oxd-loading-spinner') {
    const loader = this.page.locator(loaderSelector);
    await loader.waitFor({ state: 'hidden' });
  }

  /**
   * Mengambil screenshot dengan format standar.
   */
  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }

  /**
   * Memastikan halaman telah dimuat dengan benar.
   */
  async waitForPage(title: string) {
    await expect(this.page).toHaveTitle(new RegExp(title));
  }
}
