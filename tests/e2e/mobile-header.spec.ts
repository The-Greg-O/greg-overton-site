import { expect, test, type Page } from '@playwright/test'

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true })

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await expect(page.getByRole('banner')).toHaveAttribute('data-mode', 'shown')
})

async function scrollBy(page: Page, distance: number) {
  await page.evaluate((top) => {
    window.scrollBy({ top, behavior: 'instant' })
  }, distance)
}

test('fits the name and four touch targets in one row on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  const header = page.getByRole('banner')
  await expect(header).toHaveCSS('height', '64px')
  const links = header.getByRole('link')
  await expect(links).toHaveCount(5)
  for (const link of await links.all()) {
    await expect(link).toBeInViewport({ ratio: 1 })
    expect(await link.evaluate((element) => element.clientHeight)).toBeGreaterThanOrEqual(40)
  }
  await expect(header.getByText(/Seattle/)).toBeHidden()
})

test('slides away on descent and returns after a small upward scroll', async ({ page }) => {
  const header = page.getByRole('banner')
  await scrollBy(page, 800)
  await expect(header).not.toBeInViewport()
  await scrollBy(page, -16)
  await expect(header).toBeInViewport({ ratio: 1 })
})

test('keeps the header above the selected section after smooth navigation', async ({ page }) => {
  const link = page.getByRole('navigation').getByRole('link', { name: 'Projects' })
  const header = page.getByRole('banner')
  await link.tap()
  await expect(link).toHaveAttribute('aria-current', 'location')
  await expect
    .poll(() =>
      page.locator('#projects').evaluate((section) => {
        const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
        return Math.abs(section.getBoundingClientRect().top - padding)
      })
    )
    .toBeLessThan(1)
  await expect(header).toHaveAttribute('data-mode', 'shown')
  await expect(header).toBeInViewport({ ratio: 1 })
  await expect(page.locator('#projects h2')).toBeInViewport({ ratio: 1 })
})

test('reveals and pins focused links without motion when requested', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const header = page.getByRole('banner')
  await expect(header).toHaveCSS('transition-duration', '0s')
  await scrollBy(page, 800)
  await expect(header).not.toBeInViewport()
  await header.getByRole('link').first().focus()
  await expect(header).toBeInViewport({ ratio: 1 })
  await scrollBy(page, 200)
  await expect(header).toBeInViewport({ ratio: 1 })
})

test('shows the ticker only after the footer and restores fixed placement on tablets', async ({
  page,
}) => {
  const ticker = page.locator('.ticker')
  await expect(ticker).toHaveCSS('position', 'relative')
  await expect(ticker).not.toBeInViewport()
  await page.evaluate(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })
  })
  await expect(ticker).toBeInViewport({ ratio: 0.99 })
  await expect(page.getByRole('contentinfo')).toBeInViewport({ ratio: 1 })
  await expect(page.getByRole('banner')).not.toBeInViewport()
  await page.setViewportSize({ width: 768, height: 1024 })
  await expect(ticker).toHaveCSS('position', 'fixed')
  await scrollBy(page, 400)
  await expect(page.getByRole('banner')).toBeInViewport({ ratio: 1 })
})
