import { Page, expect } from '@playwright/test';
import * as path from 'path';

export const CAMPAIGNS_URL = 'https://dev-launchpad-ui-485798526007.us-central1.run.app/';

export interface CsvSet {
  campaignAdGroup: string;
  keywords: string;
  negativeKeywords: string;
  ads: string;
  assets: string;
}

/** Absolute paths to the valid base CSV fixtures */
export const VALID_CSVS: CsvSet = {
  campaignAdGroup:  path.resolve(__dirname, '../../fixtures/valid/campaign_ad_group.csv'),
  keywords:         path.resolve(__dirname, '../../fixtures/valid/keywords.csv'),
  negativeKeywords: path.resolve(__dirname, '../../fixtures/valid/negative_keywords.csv'),
  ads:              path.resolve(__dirname, '../../fixtures/valid/ads.csv'),
  assets:           path.resolve(__dirname, '../../fixtures/valid/assets.csv'),
};

/**
 * Merges a partial CsvSet on top of the valid base set.
 * Use this in error scenario tests to override only the file(s) that are broken.
 */
export function errorCsvs(overrides: Partial<CsvSet>): CsvSet {
  return { ...VALID_CSVS, ...overrides };
}

/**
 * Performs the full CSV upload flow:
 * Home → Campaigns → Google Ads → Continue → CSV Automation tab → upload 5 files → Proceed to Review
 */
export async function uploadCsvs(page: Page, csvs: CsvSet): Promise<void> {
  await page.goto(CAMPAIGNS_URL);
  await page.getByRole('button', { name: 'Campaigns' }).click();
  await page.getByText('Google Ads', { exact: true }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('tab', { name: 'CSV Automation' }).click();

  const fileInputs = page.getByRole('tabpanel', { name: 'CSV Automation' }).locator('input[type="file"]');
  await fileInputs.nth(0).setInputFiles(csvs.campaignAdGroup);
  await fileInputs.nth(1).setInputFiles(csvs.keywords);
  await fileInputs.nth(2).setInputFiles(csvs.negativeKeywords);
  await fileInputs.nth(3).setInputFiles(csvs.ads);
  await fileInputs.nth(4).setInputFiles(csvs.assets);

  await page.getByRole('button', { name: 'Proceed to Review' }).click();
}

/**
 * Collects all inline validation text visible on the CSV Automation tab.
 *
 * The UI shows per-file cards. Each card can display:
 *   "Missing required headers: KEYWORD  MATCH TYPE"
 * This function concatenates all card text so assertions can match any file's error.
 */
export async function getAllFileErrors(page: Page): Promise<string> {
  // After "Proceed to Review" the server validates and renders errors back into the same panel.
  // Wait for the network to settle before reading the panel text.
  await page.waitForLoadState('networkidle');
  const panel = page.getByRole('tabpanel', { name: 'CSV Automation' });
  return (await panel.textContent()) ?? '';
}

/**
 * Assert that all file rows are valid — no "Missing required headers" text anywhere.
 */
export async function expectSuccess(page: Page): Promise<void> {
  const text = await getAllFileErrors(page);
  expect(text).not.toMatch(/missing required headers/i);
}

/**
 * Assert that at least one file row contains an error matching the given pattern.
 * Pass a regex that targets text visible in the per-file error card.
 *
 * Example patterns:
 *   /KEYWORD/           — header named KEYWORD is flagged missing
 *   /Missing required/  — any header validation error
 */
export async function expectError(page: Page, pattern: RegExp | string): Promise<void> {
  const text = await getAllFileErrors(page);
  expect(text).toMatch(pattern);
}
