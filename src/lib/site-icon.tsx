import { ImageResponse } from 'next/og'
import { siteConfig } from '@/lib/constants'
import { displayFont, palette } from '@/lib/image-assets'

export async function siteIcon(size: { width: number; height: number }) {
  const font = await displayFont()
  const { firstName, lastName } = siteConfig.author
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: palette.panel,
        color: palette.acid,
        fontFamily: font.name,
        fontSize: size.width * 0.78,
        fontWeight: 800,
        borderBottom: `${String(size.width / 16)}px solid ${palette.sky}`,
      }}
    >
      {`${firstName.charAt(0)}${lastName.charAt(0)}`}
    </div>,
    { ...size, fonts: [font] }
  )
}
