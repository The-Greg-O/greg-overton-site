import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const palette = {
  background: '#08090c',
  panel: '#12141b',
  foreground: '#eef0f6',
  acid: '#b9f24b',
  sky: '#5fd4ff',
}

export async function displayFont() {
  const data = await readFile(join(process.cwd(), 'src/lib/fonts/BarlowCondensed-ExtraBold.ttf'))
  return { name: 'Barlow Condensed', data, weight: 800 } as const
}
