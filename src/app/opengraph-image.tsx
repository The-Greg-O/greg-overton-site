import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { siteConfig } from '@/lib/constants'
import { currentRole } from '@/data/roles'
import { displayFont, palette } from '@/lib/image-assets'

const portraitSize = 392

export const alt = `${siteConfig.name} — ${currentRole.title} · ${currentRole.company}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const [font, portrait] = await Promise.all([
    displayFont(),
    readFile(join(process.cwd(), 'public/images/portrait-caricature.png'), 'base64'),
  ])
  const frame = {
    border: `4px solid ${palette.acid}`,
    borderRadius: 14,
    backgroundColor: palette.panel,
  }

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 64,
        color: palette.foreground,
        backgroundColor: palette.background,
        fontFamily: font.name,
        fontWeight: 800,
        fontSize: 32,
        textTransform: 'uppercase',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: 628, gap: 32 }}>
        <div style={{ color: palette.sky }}>{siteConfig.author.location}</div>
        <div style={{ fontSize: 110, lineHeight: 1 }}>{siteConfig.name}</div>
        <div
          style={{
            ...frame,
            display: 'flex',
            flexDirection: 'column',
            fontSize: 46,
            padding: '16px 24px',
            boxShadow: `8px 8px 0 ${palette.acid}`,
          }}
        >
          <span>{currentRole.title}</span>
          <span style={{ color: palette.acid }}>{currentRole.company}</span>
        </div>
        <div style={{ color: palette.sky }}>{new URL(siteConfig.url).host}</div>
      </div>
      <div
        style={{
          ...frame,
          display: 'flex',
          width: portraitSize,
          height: portraitSize,
          backgroundImage: `url(data:image/png;base64,${portrait})`,
          backgroundSize: `${String(portraitSize)}px ${String(portraitSize)}px`,
          backgroundRepeat: 'no-repeat',
          boxShadow: `8px 8px 0 ${palette.sky}`,
        }}
      />
    </div>,
    { ...size, fonts: [font] }
  )
}
