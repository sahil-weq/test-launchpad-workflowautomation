import { test } from '@playwright/test';
import { uploadCsvs, expectSuccess, VALID_CSVS, CAMPAIGNS_URL } from './helpers/upload.helper';

test.describe('Search Template — valid upload (happy path)', () => {
  test('uploads all 5 valid CSVs without error', async ({ page }) => {
    await uploadCsvs(page, VALID_CSVS);
    await expectSuccess(page);
  });

  test('campaigns page loads before upload', async ({ page }) => {
    await page.goto(CAMPAIGNS_URL);
    // TODO: Replace with a reliable landmark that confirms the page loaded.
    // e.g. await page.getByRole('heading', { name: /campaigns/i }).waitFor();
    await page.waitForURL(`**${CAMPAIGNS_URL}`);
  });
});
