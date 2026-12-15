import { expect, test } from '@playwright/test'

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
  })

  test('shows the profile and contact links', async ({ page }) => {
    await expect(page).toHaveTitle(/Greg Overton/)
    await expect(page.getByRole('heading', { name: /Greg Overton/i, level: 1 })).toBeVisible()
    for (const section of [page.locator('#profile'), page.locator('#contact')]) {
      await expect(section.getByRole('link', { name: /github/i })).toHaveAttribute(
        'href',
        'https://github.com/The-Greg-O'
      )
      await expect(section.getByRole('link', { name: /linkedin/i })).toHaveAttribute(
        'href',
        'https://linkedin.com/in/gregoryoverton'
      )
    }
  })

  test('loads the caricature, project scenes and one real portrait at Contact', async ({
    page,
  }) => {
    const photos = [
      ['#profile', 'Caricature of Greg Overton'],
      ['#projects', 'Fleet racing on the Salish Sea with Mount Rainier in the background'],
      ['#projects', 'Climber on a snowy Himalayan ridge'],
      ['#projects', 'Hands guiding a router on a workbench'],
      ['#contact', 'Greg Overton'],
    ] as const

    for (const [section, name] of photos) {
      const image = page.getByRole('img', { name, exact: true })
      await expect(image).toHaveCount(1)
      await expect(page.locator(section).getByRole('img', { name, exact: true })).toBeVisible()
      await image.scrollIntoViewIfNeeded()
      await expect(image).toBeInViewport()
      await image.evaluate((element: HTMLImageElement) => element.decode())
    }
  })

  test('tracks each section and returns to Now above the timeline', async ({ page }) => {
    const nav = page.getByRole('navigation')
    for (const id of ['now', 'career', 'projects', 'contact', 'now']) {
      const link = nav.locator(`a[href="#${id}"]`)
      await link.click()
      await expect(link).toHaveAttribute('aria-current', 'location')
      await expect(page.locator(`#${id} h2`)).toBeInViewport()
      await expect(nav.locator('[aria-current]')).toHaveCount(1)
    }
  })

  test('tracks the band below the header when scrolling without a link', async ({ page }) => {
    const current = page.locator('nav [aria-current]')
    await page.evaluate(() => document.fonts.ready)
    await page.evaluate(() => {
      const projects = document.getElementById('projects')
      const header = document.querySelector('header')
      if (!projects || !header) throw new Error('Missing projects or header')
      window.scrollTo(0, projects.offsetTop - header.offsetHeight - 90)
    })
    await expect(current).toHaveAttribute('href', '#career')
    await page.evaluate(() => {
      window.scrollBy(0, 60)
    })
    await expect(current).toHaveAttribute('href', '#projects')
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight)
    })
    await expect(current).toHaveAttribute('href', '#contact')
    await page.evaluate(() => {
      window.scrollBy(0, -100)
    })
    await expect(current).toHaveAttribute('href', '#projects')
  })

  test('opens past highlights with the keyboard', async ({ page }) => {
    const role = page.locator('#career details').first()
    const summary = role.locator('summary')
    await expect(role.getByRole('list')).toBeHidden()
    await summary.press('Enter')
    await expect(role.getByRole('list')).toBeVisible()
    await summary.press('Space')
    await expect(role.getByRole('list')).toBeHidden()
  })

  test('filters by keyboard, keeps focus and restores all cards', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 960 })
    const projects = page.locator('#projects')
    await expect(projects.getByRole('button', { expanded: false })).toHaveCount(0)
    await expect(projects.getByRole('list')).toHaveCount(5)
    const nav = page.locator('nav a[href="#projects"]')
    await nav.click()
    await expect(nav).toHaveAttribute('aria-current', 'location')
    const cards = projects.getByRole('listitem')
    const count = await cards.count()
    const home = projects.getByRole('button', { name: /home & everyday/i })
    await home.press('Space')
    await expect(home).toBeFocused()
    await expect(home).toHaveAttribute('aria-pressed', 'true')
    await expect(cards).toHaveCount(1)
    await expect(cards.first()).toContainText('Stoke Lair')
    const pageEnd = page.locator('#page-end')
    await expect(pageEnd).not.toBeInViewport()
    await expect(nav).toHaveAttribute('aria-current', 'location')
    await page.setViewportSize({ width: 1280, height: 1200 })
    await expect(pageEnd).toBeInViewport()
    await expect(page.locator('nav a[href="#contact"]')).toHaveAttribute('aria-current', 'location')
    await projects.getByRole('button', { name: /^all$/i }).press('Enter')
    await expect(cards).toHaveCount(count)
    await expect(home).toHaveAttribute('aria-pressed', 'false')
    await expect(pageEnd).not.toBeInViewport()
    await expect(page.locator('nav a[href="#contact"]')).not.toHaveAttribute('aria-current')
  })

  test('fits the hero and the start of Now on a desktop screen', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.evaluate(() => document.fonts.ready)
    await expect(page.locator('#profile')).toBeInViewport({ ratio: 1 })
    await expect(page.locator('#now h2')).toBeInViewport({ ratio: 1 })
  })

  test('keeps navigation and content within a narrow phone screen', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    for (const toggle of await page.locator('#projects h3 button').all()) {
      await toggle.click()
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    for (const group of await page.locator('#projects ul').all()) {
      await expect(group).toHaveCSS('grid-template-columns', /^\d+(\.\d+)?px$/)
    }
    await page.locator('nav a[href="#projects"]').click()
    await expect(page.locator('#projects h2')).toBeInViewport()
  })

  test('respects reduced motion and lets readers pause and resume', async ({ page }) => {
    const track = page.locator('.ticker-track')
    await expect(track).toHaveCSS('animation-name', 'none')
    await expect(page.getByRole('button', { name: /pause ticker/i })).toBeHidden()
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await expect(track).toHaveCSS('animation-name', 'marquee')
    await page.getByRole('button', { name: /pause ticker/i }).click()
    await expect(track).toHaveCSS('animation-play-state', 'paused')
    await page.getByRole('button', { name: /resume ticker/i }).click()
    await expect(track).toHaveCSS('animation-play-state', 'running')
    await page.evaluate(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })
    })
    await page.getByRole('link', { name: /source/i }).click({ trial: true })
  })

  test('focuses the skip link first and shows keyboard focus on header and hero links', async ({
    page,
  }) => {
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
    const targets = page.locator('header a, #profile a')
    for (const link of await targets.all()) {
      await page.keyboard.press('Tab')
      await expect(link).toBeFocused()
      await expect(link).toHaveCSS('outline-style', 'solid')
      await expect(link).toHaveCSS('outline-width', '2px')
    }
  })
})

test('404 offers a way home', async ({ page }) => {
  const response = await page.goto('/non-existent-page')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: '404' })).toBeVisible()
  await page.getByRole('link', { name: /go home/i }).click()
  await expect(page).toHaveURL('/')
})
