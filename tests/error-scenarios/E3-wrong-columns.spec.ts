import { test } from '@playwright/test';
import * as path from 'path';
import { uploadCsvs, expectError, errorCsvs } from '../helpers/upload.helper';

test.describe('E3 — Wrong column names', () => {
  test('shows error when campaign_ad_group CSV has unrecognized column headers', async ({ page }) => {
    const csvs = errorCsvs({
      campaignAdGroup: path.resolve(__dirname, '../../fixtures/E3-wrong-columns/campaign_ad_group.csv'),
    });

    await uploadCsvs(page, csvs);

    // TODO: Confirm exact error message text after running against the real app.
    await expectError(page, /column|header|unrecognized|invalid.*format/i);
  });
});
