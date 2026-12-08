import { createBdd } from 'playwright-bdd';
import { areAnagrams } from '../../src/anagram-checker';
import { expect, test } from '../fixtures/test';

const { Given, When, Then } = createBdd(test);

Given(
  'the input strings {string} and {string}',
  async ({ scenarioContext }, first: string, second: string) => {
    scenarioContext.firstString = first;
    scenarioContext.secondString = second;
  },
);

When('I check them directly for anagrams', async ({ scenarioContext }) => {
  const { firstString, secondString } = scenarioContext;
  if (firstString === undefined || secondString === undefined) {
    throw new Error('Both input strings must be set before running the direct checker.');
  }

  scenarioContext.directResult = areAnagrams(firstString, secondString);
});

Then(
  'the direct checker result is {string}',
  async ({ scenarioContext }, expected: string) => {
    expect(scenarioContext.directResult).toBe(expected === 'true');
  },
);
