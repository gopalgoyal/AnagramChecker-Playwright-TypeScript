import { createBdd } from 'playwright-bdd';
import { AnagramPage } from '../pages/anagram-page';
import { expect, test } from '../fixtures/test';

const { Given, When, Then } = createBdd(test);

Given('I open the anagram checker', async ({ page }) => {
  await new AnagramPage(page).open();
});

When(
  'I check {string} against {string}',
  async ({ page }, first: string, second: string) => {
    await new AnagramPage(page).check(first, second);
  },
);

Then('I see the result {string}', async ({ page }, message: string) => {
  await expect(new AnagramPage(page).result).toHaveText(message);
});
