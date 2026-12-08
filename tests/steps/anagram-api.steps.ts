import { createBdd } from 'playwright-bdd';
import { expect, test } from '../fixtures/test';

const { When, Then } = createBdd(test);

When(
  'I submit {string} and {string} to the anagram API',
  async ({ request, scenarioContext }, first: string, second: string) => {
    scenarioContext.apiResponse = await request.post('/api/anagram', {
      data: { string1: first, string2: second },
    });
  },
);

Then('the API responds with status {int}', async ({ scenarioContext }, status: number) => {
  const response = scenarioContext.apiResponse;
  if (!response) {
    throw new Error('No API response is available; submit a request before checking its status.');
  }

  expect(response.status()).toBe(status);
});

Then(
  'the API anagram result is {string}',
  async ({ scenarioContext }, expected: string) => {
    const response = scenarioContext.apiResponse;
    if (!response) {
      throw new Error('No API response is available; submit a request before checking its result.');
    }

    const body: unknown = await response.json();
    expect(body).toMatchObject({ isAnagram: expected === 'true' });
  },
);
