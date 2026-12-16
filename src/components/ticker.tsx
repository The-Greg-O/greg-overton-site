'use client'

import { useReducer } from 'react'
import { labels, tickerPhrases } from '@/lib/constants'
import { playback } from '@/lib/ticker'

export function Ticker() {
  const [state, dispatch] = useReducer(playback, { status: 'running' })
  const paused = state.status === 'paused'

  return (
    <div className="ticker label">
      <div className="overflow-hidden motion-safe:mr-14">
        <div className="ticker-track" style={{ animationPlayState: state.status }}>
          {[false, true].map((duplicate) => (
            <div key={String(duplicate)} aria-hidden={duplicate} className="ticker-phrases">
              {tickerPhrases.map((phrase) => (
                <span key={phrase}>{phrase}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="absolute inset-y-1 right-2 w-9 rounded bg-panel text-sky hover:text-acid focus-visible:outline-offset-0 motion-reduce:hidden"
        aria-label={paused ? labels.play : labels.pause}
        onClick={() => {
          dispatch(paused ? { type: 'resume' } : { type: 'pause' })
        }}
      >
        <span aria-hidden>{paused ? '▶' : 'Ⅱ'}</span>
      </button>
    </div>
  )
}
