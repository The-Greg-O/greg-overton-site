export type Playback = { status: 'running' } | { status: 'paused' }
export type PlaybackEvent = { type: 'pause' } | { type: 'resume' }

export function playback(state: Playback, event: PlaybackEvent): Playback {
  if (state.status === 'running' && event.type === 'pause') return { status: 'paused' }
  if (state.status === 'paused' && event.type === 'resume') return { status: 'running' }
  return state
}
