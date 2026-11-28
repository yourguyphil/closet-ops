import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('dashboard and direct refresh use the project subpath', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/closet-ops/');
  await expect(page.getByRole('heading', { name: 'Apartment Home Lab' })).toBeVisible();
  await page.getByRole('link', { name: 'Explore architecture' }).click();
  await expect(page.getByRole('heading', { name: 'Platform architecture' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'System Architecture' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('roadmap progress and edits persist', async ({ page }) => {
  await page.goto('/closet-ops/#/roadmap');
  const first = page.getByRole('checkbox', { name: /^Complete / }).first();
  await first.check();
  await page.reload();
  await expect(first).toBeChecked();
  await page.getByRole('checkbox', { name: 'Incomplete only' }).check();
  await expect(first).not.toBeChecked();
});

test('recording verified setup tasks preserves existing roadmap edits', async ({ page }) => {
  await page.goto('/closet-ops/#/roadmap');
  const githubSummary = page.locator('#phase-4 summary').filter({ hasText: 'Install GitHub CLI' });
  await githubSummary.click();
  const githubTask = page.locator('details[open]');
  await githubTask.getByLabel('Status').selectOption('In progress');
  await githubTask.getByLabel('Notes').fill('Check CLI access from the phone');

  await page.goto('/closet-ops/');
  const snapshot = page.getByRole('region', { name: 'Home lab setup progress' });
  await snapshot.getByRole('button', { name: 'Record 9 verified tasks' }).click();
  await expect(page.getByText(/9 of \d+ tasks complete/)).toBeVisible();
  await page.reload();
  await expect(snapshot.getByRole('button', { name: /Record .* verified/ })).toHaveCount(0);
  await snapshot.getByRole('link', { name: 'Open roadmap' }).click();
  await expect(page.getByRole('checkbox', { name: 'Complete Install Git', exact: true })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Complete Install Codex', exact: true })).toBeChecked();
  await expect(page.locator('#phase-4 summary').filter({ has: page.getByText('Install Git', { exact: true }) })).toContainText('2026-11-26');
  await expect(page.locator('#phase-4 summary').filter({ hasText: 'Install Codex' })).toContainText('2026-11-28');
  await expect(page.getByRole('checkbox', { name: 'Complete Install GitHub CLI' })).not.toBeChecked();
  await githubSummary.click();
  await expect(githubTask.getByLabel('Status')).toHaveValue('In progress');
  await expect(githubTask.getByLabel('Notes')).toHaveValue('Check CLI access from the phone');
});

test('shopping calculations change when quantities are edited', async ({ page }) => {
  await page.goto('/closet-ops/#/shopping');
  const estimated = page.locator('.metric').filter({ hasText: 'Estimated total' }).locator('strong');
  const prior = Number((await estimated.textContent())?.replace(/[^0-9.]/g, ''));
  await page.getByText('Compact desk', { exact: true }).click();
  await page.locator('details[open]').getByLabel('Quantity').fill('2');
  await expect(estimated).toHaveText(`$${(prior + 50).toFixed(2)}`);
});

test('electricity chart and estimate respond to user inputs', async ({ page }) => {
  await page.goto('/closet-ops/#/cost');
  await expect(page.getByText('$3.46').first()).toBeVisible();
  await page.getByLabel('Electricity rate').fill('0.32');
  await expect(page.getByText('$6.91').first()).toBeVisible();
});

test('service edits, downloads and validated import round-trip', async ({ page }) => {
  await page.goto('/closet-ops/#/services');
  await page.getByRole('button', { name: 'Add service' }).click();
  await page.getByText('New service', { exact: true }).click();
  await page.locator('details[open]').getByLabel('Service name').fill('Example status endpoint');
  await page.getByRole('button', { name: /Planning data/ }).click();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export JSON' }).click()]);
  const buffer = await readFile((await download.path())!);
  expect(buffer.toString()).toContain('Example status endpoint');
  await page.locator('input[type=file]').setInputFiles({ name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from('{}') });
  await expect(page.getByRole('status')).toContainText('Invalid ClosetOps');
  await page.locator('input[type=file]').setInputFiles({ name: 'valid.json', mimeType: 'application/json', buffer });
  await page.getByRole('button', { name: 'Replace current plan' }).click();
  await expect(page.getByRole('status')).toContainText('Planning data imported');
  await page.reload();
  await expect(page.getByText('Example status endpoint', { exact: true })).toBeVisible();
});

test('mobile navigation and command search work without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/closet-ops/');
  await expect(page.getByRole('region', { name: 'Home lab setup progress' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('link', { name: 'Hardware', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Hardware', exact: true })).toBeVisible();
  await page.keyboard.press('Control+k');
  await page.getByRole('textbox', { name: 'Search across the plan' }).fill('Get-PhysicalDisk');
  await page.getByRole('link', { name: /Verify the laptop first/ }).click();
  await expect(page).toHaveURL(/#\/hardware\/verify-the-laptop-first/);
  await expect(page.getByRole('heading', { name: 'Verify the laptop first' })).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
