import { createBdd } from 'playwright-bdd';
import { DatabaseClient } from '../support/database-client';
import { expect, test } from '../fixtures/test';

const { Given, When, Then } = createBdd(test);

Given('database testing is configured', async () => {
  test.skip(!process.env.DATABASE_URL, 'Set DATABASE_URL to run database scenarios.');
});

When('I run a basic database connectivity query', async ({ scenarioContext }) => {
  const database = new DatabaseClient();
  try {
    const result = await database.query('SELECT 1 AS connected');
    scenarioContext.databaseResult = result.rows[0]?.connected;
  } finally {
    await database.close();
  }
});

Then('the database query returns {int}', async ({ scenarioContext }, expected: number) => {
  expect(scenarioContext.databaseResult).toBe(expected);
});
