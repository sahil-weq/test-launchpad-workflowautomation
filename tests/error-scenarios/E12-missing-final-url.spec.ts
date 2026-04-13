import { test } from '@playwright/test';
import * as path from 'path';
import { uploadCsvs, expectError, errorCsvs } from '../helpers/upload.helper';

test.describe('E12 — Missing FINAL URL in ad', () => {
  test('shows error when an ad row has a blank FINAL URL', async ({ page }) => {
    const csvs = errorCsvs({
      ads: path.resolve(__dirname, '../../fixtures/E12-missing-final-url/ads.csv'),
    });

    await uploadCsvs(page, csvs);

    // TODO: Confirm exact error message text after running against the real app.
    await expectError(page, /final url|url.*required|missing.*url/i);
  });
});
