import { describe, expect, it } from 'vitest'
import { playback, type Playback } from '@/lib/ticker'

describe('ticker playback', () => {
  it('pauses until explicitly resumed', () => {
    const running: Playback = { status: 'running' }
    const paused = playback(running, { type: 'pause' })
    expect(paused).toEqual({ status: 'paused' })
    expect(playback(paused, { type: 'pause' })).toBe(paused)
    expect(playback(paused, { type: 'resume' })).toEqual(running)
  })
})
