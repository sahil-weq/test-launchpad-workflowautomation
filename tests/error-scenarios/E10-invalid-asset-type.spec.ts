import { test } from '@playwright/test';
import * as path from 'path';
import { uploadCsvs, expectError, errorCsvs } from '../helpers/upload.helper';

test.describe('E10 — Invalid asset type', () => {
  test('shows error when asset type "Banner" is not in the allowed list', async ({ page }) => {
    const csvs = errorCsvs({
      assets: path.resolve(__dirname, '../../fixtures/E10-invalid-asset-type/assets.csv'),
    });

    await uploadCsvs(page, csvs);

    // TODO: Confirm exact error message text after running against the real app.
    await expectError(page, /asset type|invalid.*type|unsupported|banner/i);
  });
});
