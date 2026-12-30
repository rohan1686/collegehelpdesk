import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('button', { name: 'Chat with EduReach Bot' }).click();
  await page.getByRole('button', { name: 'What courses do you offer?' }).click();
  await page.locator('.bg-maroon > .flex.items-center.gap-1').click();
  await page.locator('.flex.items-center > button:nth-child(2)').first().click();
});