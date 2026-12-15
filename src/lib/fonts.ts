import localFont from 'next/font/local'
import { IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google'

export const barlow = localFont({
  src: './fonts/BarlowCondensed-ExtraBold.ttf',
  variable: '--font-display',
  weight: '800',
  display: 'swap',
})

export const plex = IBM_Plex_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
})

export const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
  weight: '500',
})
