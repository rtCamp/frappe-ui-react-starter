import { test, expect } from '@playwright/test';

test('renders the starter page', async ({ page }) => {
	await page.goto('/');

	await expect(
		page.getByRole('heading', { name: /frappe ui react starter/i })
	).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Card Component' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Tabs Component' })).toBeVisible();
});

test('switches tab content when a tab is clicked', async ({ page }) => {
	await page.goto('/');

	await expect(page.getByText(/Lorem ipsum dolor sit amet/)).toBeVisible();

	await page.getByRole('button', { name: 'Getting Started' }).click();

	await expect(page.getByText(/Ut enim ad minim veniam/)).toBeVisible();
	await expect(page.getByText(/Lorem ipsum dolor sit amet/)).toBeHidden();
});
