import { test as base } from 'playwright-bdd';
import type { APIResponse } from '@playwright/test';

type ScenarioContext = {
  firstString?: string;
  secondString?: string;
  directResult?: boolean;
  apiResponse?: APIResponse;
  databaseResult?: unknown;
};

export const test = base.extend<{ scenarioContext: ScenarioContext }>({
  scenarioContext: async ({}, use) => {
    await use({});
  },
});

export { expect } from '@playwright/test';
