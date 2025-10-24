import { test, expect } from '@playwright/test'

test.describe('Portfolio Management E2E', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the portfolio page and ensure we're logged in
    await page.goto('/auth/signin')
    await page.fill('[data-testid="email-input"]', 'test@example.com')
    await page.fill('[data-testid="password-input"]', 'password123')
    await page.click('[data-testid="signin-button"]')
    await page.waitForURL('**/portfolio')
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

test.describe('Portfolio Rebalancing E2E', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to rebalancing page
    await page.goto('/auth/signin')
    await page.fill('[data-testid="email-input"]', 'test@example.com')
    await page.fill('[data-testid="password-input"]', 'password123')
    await page.click('[data-testid="signin-button"]')
    await page.goto('/portfolio/rebalance')
  })

  test('should display rebalancing interface', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Portfolio Rebalancing')
    await expect(page.locator('text=Target Allocations')).toBeVisible()
    await expect(page.locator('text=Current Allocations')).toBeVisible()
  })

  test('should show preset allocation templates', async ({ page }) => {
    await expect(page.locator('text=Conservative')).toBeVisible()
    await expect(page.locator('text=Balanced')).toBeVisible()
    await expect(page.locator('text=Aggressive')).toBeVisible()
    await expect(page.locator('text=Crypto Focused')).toBeVisible()
  })

  test('should apply preset allocation', async ({ page }) => {
    // Click on a preset
    await page.click('button:has-text("Balanced")')

    // Check if allocations are applied
    await expect(page.locator('text=50%')).toBeVisible() // Large Cap Stocks
    await expect(page.locator('text=15%')).toBeVisible() // Small Cap Stocks
  })

  test('should calculate rebalancing suggestions', async ({ page }) => {
    // Set some target allocations
    await page.fill('[placeholder="0"]', '60') // First asset
    await page.fill('[placeholder="0"]:last', '40') // Second asset

    // Calculate rebalancing
    await page.click('button:has-text("Calculate Rebalancing")')

    // Should show results
    await expect(page.locator('text=Rebalancing Suggestions')).toBeVisible()
  })

  test('should validate allocation totals', async ({ page }) => {
    // Set allocations that don't sum to 100%
    await page.fill('[placeholder="0"]', '30')
    await page.fill('[placeholder="0"]:last', '50')

    // Try to calculate
    await page.click('button:has-text("Calculate Rebalancing")')

    // Should show validation error
    await expect(page.locator('text=must sum to 100%')).toBeVisible()
  })
})

test.describe('Authentication E2E', () => {
  test('should allow user to sign in', async ({ page }) => {
    await page.goto('/auth/signin')

    await page.fill('[data-testid="email-input"]', 'test@example.com')
    await page.fill('[data-testid="password-input"]', 'password123')
    await page.click('[data-testid="signin-button"]')

    await expect(page).toHaveURL(/.*portfolio/)
  })

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/auth/signin')

    await page.fill('[data-testid="email-input"]', 'wrong@example.com')
    await page.fill('[data-testid="password-input"]', 'wrongpassword')
    await page.click('[data-testid="signin-button"]')

    await expect(page.locator('text=Invalid credentials')).toBeVisible()
  })

  test('should allow user to sign out', async ({ page }) => {
    await page.goto('/auth/signin')
    await page.fill('[data-testid="email-input"]', 'test@example.com')
    await page.fill('[data-testid="password-input"]', 'password123')
    await page.click('[data-testid="signin-button"]')

    await page.click('[data-testid="user-menu"]')
    await page.click('[data-testid="signout-button"]')

    await expect(page).toHaveURL(/.*auth\/signin/)
  })
})

test.describe('Navigation E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/signin')
    await page.fill('[data-testid="email-input"]', 'test@example.com')
    await page.fill('[data-testid="password-input"]', 'password123')
    await page.click('[data-testid="signin-button"]')
  })

  test('should navigate between portfolio pages', async ({ page }) => {
    // Should start on portfolio page
    await expect(page).toHaveURL(/.*portfolio/)

    // Navigate to rebalancing page
    await page.click('a:has-text("Rebalancing")')
    await expect(page).toHaveURL(/.*rebalance/)

    // Navigate back to main portfolio
    await page.click('a:has-text("Portfolio")')
    await expect(page).toHaveURL(/.*portfolio$/)
  })

  test('should show navigation menu', async ({ page }) => {
    await expect(page.locator('nav')).toBeVisible()
    await expect(page.locator('a:has-text("Portfolio")')).toBeVisible()
    await expect(page.locator('a:has-text("Rebalancing")')).toBeVisible()
  })
})
