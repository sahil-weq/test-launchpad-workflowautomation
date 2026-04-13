import { test } from '@playwright/test';
import * as path from 'path';
import { uploadCsvs, expectError, errorCsvs } from '../helpers/upload.helper';

test.describe('E1 — Ghost campaign (no ads / keywords)', () => {
  test('shows error when campaign exists in sheet 1 but has no data in other sheets', async ({ page }) => {
    const csvs = errorCsvs({
      campaignAdGroup: path.resolve(__dirname, '../../fixtures/E1-ghost-campaign/campaign_ad_group.csv'),
    });

    await uploadCsvs(page, csvs);

    // TODO: Confirm exact error message text after running against the real app.
    await expectError(page, /no keywords|no ads|campaign.*empty|missing data/i);
  });
});
