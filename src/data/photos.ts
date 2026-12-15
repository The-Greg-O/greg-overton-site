import { siteConfig } from '@/lib/constants'

export const portrait = {
  src: '/images/plate-01-portrait.jpeg',
  alt: siteConfig.name,
  width: 768,
  height: 1024,
  position: '50% 30%',
}

export const scenes = [
  {
    src: '/images/plate-02-fleet.jpeg',
    alt: 'Fleet racing on the Salish Sea with Mount Rainier in the background',
    caption: 'Salish Sea · 47.6°N',
    width: 1024,
    height: 768,
    position: '50% 45%',
  },
  {
    src: '/images/plate-himalaya.jpeg',
    alt: 'Climber on a snowy Himalayan ridge',
    caption: 'Himalaya · 28.0°N',
    width: 724,
    height: 1086,
    position: '50% 45%',
  },
  {
    src: '/images/plate-workshop.jpeg',
    alt: 'Hands guiding a router on a workbench',
    caption: 'Seattle workshop · 47.6°N',
    width: 1086,
    height: 724,
    position: '50% 50%',
  },
]
