import { test } from '@playwright/test';
import * as path from 'path';
import { uploadCsvs, expectError, errorCsvs } from '../helpers/upload.helper';

test.describe('E2 — Insufficient headlines / descriptions', () => {
  test('shows error when ad has fewer than 3 headlines', async ({ page }) => {
    const csvs = errorCsvs({
      ads: path.resolve(__dirname, '../../fixtures/E2-missing-headlines/ads.csv'),
    });

    await uploadCsvs(page, csvs);

    // TODO: Confirm exact error message text after running against the real app.
    await expectError(page, /headline|minimum.*3|required.*headline/i);
  });

  test('shows error when ad has fewer than 2 descriptions', async ({ page }) => {
    const csvs = errorCsvs({
      ads: path.resolve(__dirname, '../../fixtures/E2-missing-headlines/ads.csv'),
    });

    await uploadCsvs(page, csvs);

    // TODO: Confirm exact error message text after running against the real app.
    await expectError(page, /description|minimum.*2|required.*description/i);
  });
});
