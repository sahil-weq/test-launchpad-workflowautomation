import { test } from '@playwright/test';
import * as path from 'path';
import { uploadCsvs, expectError, errorCsvs } from '../helpers/upload.helper';

test.describe('E6 — Invalid keyword match type', () => {
  test('shows error when keyword match type is "Modified" or "BMM"', async ({ page }) => {
    const csvs = errorCsvs({
      keywords: path.resolve(__dirname, '../../fixtures/E6-invalid-match-type/keywords.csv'),
    });

    await uploadCsvs(page, csvs);

    // TODO: Confirm exact error message text after running against the real app.
    await expectError(page, /match type|invalid.*type|must be exact|phrase|broad/i);
  });
});
