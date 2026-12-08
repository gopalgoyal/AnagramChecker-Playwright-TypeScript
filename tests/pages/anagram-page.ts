import type { Locator, Page } from '@playwright/test';

export class AnagramPage {
  readonly firstString: Locator;
  readonly secondString: Locator;
  readonly checkButton: Locator;
  readonly result: Locator;

  constructor(private readonly page: Page) {
    this.firstString = page.getByLabel('First string');
    this.secondString = page.getByLabel('Second string');
    this.checkButton = page.getByRole('button', { name: 'Check' });
    this.result = page.getByRole('status');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async check(first: string, second: string): Promise<void> {
    await this.firstString.fill(first);
    await this.secondString.fill(second);
    await this.checkButton.click();
  }
}
