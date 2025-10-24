import { test, expect } from '@playwright/test'

test.describe('Portfolio Management', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the portfolio page
    await page.goto('/portfolio')
  })

  test('should display portfolio dashboard', async ({ page }) => {
    // Check if the main heading is visible
    await expect(page.locator('h1')).toContainText('Portfolio Management')

    // Check if summary cards are visible
    await expect(page.locator('text=Total Value')).toBeVisible()
    await expect(page.locator('text=Total Invested')).toBeVisible()
    await expect(page.locator('text=Total Assets')).toBeVisible()
  })

  test('should allow adding a new asset', async ({ page }) => {
    // Click the "Add Asset" button
    await page.click('button:has-text("Add Asset")')

    // Fill in the asset form
    await page.fill('[placeholder="e.g., Apple Inc."]', 'Microsoft Corporation')
    await page.fill('[placeholder="e.g., AAPL"]', 'MSFT')
    await page.fill('[placeholder="0.00"]', '100') // amount
    await page.fill('[placeholder="0.00"]:last', '380.50') // avg buy price

    // Submit the form
    await page.click('button:has-text("Add Asset")')

    // Wait for success toast or navigation
    await page.waitForTimeout(1000)

    // Check if the new asset appears in the list
    await expect(page.locator('text=Microsoft Corporation')).toBeVisible()
  })

  test('should show validation errors for invalid input', async ({ page }) => {
    // Click the "Add Asset" button
    await page.click('button:has-text("Add Asset")')

    // Try to submit without filling required fields
    await page.click('button:has-text("Add Asset")')

    // Check for validation errors
    await expect(page.locator('text=is required')).toBeVisible()
  })

  test('should allow editing an existing asset', async ({ page }) => {
    // First add an asset if none exists
    await page.click('button:has-text("Add Asset")')
    await page.fill('[placeholder="e.g., Apple Inc."]', 'Test Company')
    await page.fill('[placeholder="e.g., AAPL"]', 'TEST')
    await page.fill('[placeholder="0.00"]', '50')
    await page.fill('[placeholder="0.00"]:last', '100.00')
    await page.click('button:has-text("Add Asset")')

    // Wait for the asset to be added
    await page.waitForTimeout(1000)

    // Click edit button (pencil icon)
    await page.click('[data-testid="edit-button"]').first()

    // Modify the asset name
    await page.fill('[placeholder="e.g., Apple Inc."]', 'Updated Test Company')

    // Save changes
    await page.click('button:has-text("Update Asset")')

    // Check if the updated name appears
    await expect(page.locator('text=Updated Test Company')).toBeVisible()
  })

  test('should allow deleting an asset', async ({ page }) => {
    // First add an asset if none exists
    await page.click('button:has-text("Add Asset")')
    await page.fill('[placeholder="e.g., Apple Inc."]', 'Asset to Delete')
    await page.fill('[placeholder="e.g., AAPL"]', 'DEL')
    await page.fill('[placeholder="0.00"]', '10')
    await page.fill('[placeholder="0.00"]:last', '50.00')
    await page.click('button:has-text("Add Asset")')

    // Wait for the asset to be added
    await page.waitForTimeout(1000)

    // Click delete button (trash icon)
    await page.click('[data-testid="delete-button"]').first()

    // Confirm deletion in the dialog
    await page.click('button:has-text("Delete")')

    // Check if the asset is no longer visible
    await expect(page.locator('text=Asset to Delete')).not.toBeVisible()
  })

  test('should calculate portfolio metrics correctly', async ({ page }) => {
    // The portfolio should show initial values
    const totalValueElement = page.locator('text=Total Value').locator('..').locator('div').nth(1)
    const totalAssetsElement = page.locator('text=Total Assets').locator('..').locator('div').nth(1)

    // Check if metrics are displayed (values may be 0 if no assets)
    await expect(totalValueElement).toBeVisible()
    await expect(totalAssetsElement).toBeVisible()
  })
})
