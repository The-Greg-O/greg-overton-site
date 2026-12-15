import { expect, test } from '@playwright/test'

test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  contextOptions: { reducedMotion: 'reduce' },
})

test.describe('Server-rendered projects', () => {
  test.use({ javaScriptEnabled: false })

  test('hides lists on phones and shows them from the tablet breakpoint', async ({ page }) => {
    await page.goto('/')
    const projects = page.locator('#projects')
    await expect(projects.getByRole('button', { expanded: false })).toHaveCount(5)
    await expect(projects.getByRole('list')).toHaveCount(0)
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(projects.getByRole('button', { expanded: false })).toHaveCount(0)
    await expect(projects.getByRole('list')).toHaveCount(5)
  })
})

test('opens project groups on tap and collapses them when returning to All', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await page.locator('nav a[href="#projects"]').tap()
  const projects = page.locator('#projects')
  const collapsed = projects.getByRole('button', { expanded: false })
  await expect(collapsed).toHaveCount(5)
  await expect(projects.getByRole('list')).toHaveCount(0)
  const height = await projects.evaluate((section) => section.getBoundingClientRect().height)
  expect(height).toBeLessThanOrEqual(1250)

  const marine = projects.getByRole('button', { name: /marine & sailing 6 projects/i })
  await marine.tap()
  await expect(marine).toHaveAttribute('aria-expanded', 'true')
  await expect(projects.getByRole('listitem')).toHaveCount(6)
  const bridge = projects.getByRole('link', { name: /signalk/i })
  await expect(bridge).toBeVisible()
  await marine.press('Space')
  await expect(bridge).toBeHidden()
  await marine.press('Tab')
  const rocketry = projects.getByRole('button', { name: /rocketry 2 projects/i })
  await expect(rocketry).toBeFocused()
  await rocketry.press('Enter')
  await expect(projects.getByText('MaxQ Lab')).toBeVisible()

  const filters = projects.getByRole('group')
  await filters.getByRole('button', { name: 'Home & everyday' }).tap()
  await expect(projects.getByRole('listitem')).toHaveCount(1)
  await expect(projects.getByRole('heading', { name: 'Stoke Lair' })).toBeVisible()
  await filters.getByRole('button', { name: 'All' }).tap()
  await expect(collapsed).toHaveCount(5)
  await expect(projects.getByRole('list')).toHaveCount(0)
})
