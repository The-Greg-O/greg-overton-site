import { expect, test } from '@playwright/test'

test.describe('Sitemap', () => {
  test('serves /sitemap.xml with the canonical URL', async ({ request }) => {
    const response = await request.get('/sitemap.xml')

    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toMatch(/xml/)

    const body = await response.text()
    expect(body).toContain('<loc>https://gregoverton.com</loc>')
    expect(body).toContain('<lastmod>')
  })

  test('robots.txt advertises the sitemap', async ({ request }) => {
    const response = await request.get('/robots.txt')

    expect(response.status()).toBe(200)
    expect(await response.text()).toContain('Sitemap: https://gregoverton.com/sitemap.xml')
  })
})

test('publishes the full project list and current role in llms.txt', async ({ request }) => {
  const response = await request.get('/llms.txt')
  expect(response.ok()).toBe(true)
  const text = await response.text()
  expect(text).toContain('Sr AI Infrastructure Engineer at Stoke Space')
  expect(text).toContain('SV Afterglow Data Hub')
  expect(text).toContain('Foundry')
})

test('serves the social preview and icons at their declared dimensions', async ({ request }) => {
  for (const [route, width, height] of [
    ['/opengraph-image', 1200, 630],
    ['/icon', 32, 32],
    ['/apple-icon', 180, 180],
  ] as const) {
    const response = await request.get(route)
    expect(response.ok()).toBe(true)
    expect(response.headers()['content-type']).toContain('image/png')
    const png = await response.body()
    expect(png.readUInt32BE(16)).toBe(width)
    expect(png.readUInt32BE(20)).toBe(height)
  }
})
