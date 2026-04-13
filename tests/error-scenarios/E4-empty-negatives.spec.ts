import { test } from '@playwright/test';
import * as path from 'path';
import { uploadCsvs, expectSuccess, errorCsvs } from '../helpers/upload.helper';

test.describe('E4 — Empty negative keywords (pass case)', () => {
  test('upload succeeds when negative_keywords CSV has only a header and no data rows', async ({ page }) => {
    const csvs = errorCsvs({
      negativeKeywords: path.resolve(__dirname, '../../fixtures/E4-empty-negatives/negative_keywords.csv'),
    });

    await uploadCsvs(page, csvs);

    // Empty negatives is explicitly allowed — the upload should succeed.
    await expectSuccess(page);
  });
});
