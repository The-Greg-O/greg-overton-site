import { updateHeader, type HeaderEvent, type HeaderState } from '@/lib/header'

export function watchMobileHeader(header: HTMLElement) {
  const mobile = window.matchMedia('(width < 768px)')
  let stop: (() => void) | undefined

  const sync = () => {
    stop?.()
    stop = mobile.matches ? trackScroll(header) : undefined
  }
  sync()
  mobile.addEventListener('change', sync)
  return () => {
    mobile.removeEventListener('change', sync)
    stop?.()
  }
}

function trackScroll(header: HTMLElement) {
  const controller = new AbortController()
  const { signal } = controller
  let height = header.offsetHeight
  let frame = 0
  let idleFrame = 0
  let state: HeaderState = header.matches(':focus-within')
    ? { mode: 'focused' }
    : { mode: 'shown', low: window.scrollY }

  function dispatch(event: HeaderEvent) {
    const next = updateHeader(state, event)
    if (next.mode !== state.mode) header.toggleAttribute('data-hidden', next.mode === 'hidden')
    state = next
  }

  function settle() {
    window.cancelAnimationFrame(idleFrame)
    if (state.mode === 'navigating') dispatch({ type: 'settle', y: window.scrollY })
  }

  function settleWhenIdle() {
    window.cancelAnimationFrame(idleFrame)
    let framesLeft = 4
    const check = () => {
      if (--framesLeft === 0) settle()
      else idleFrame = window.requestAnimationFrame(check)
    }
    idleFrame = window.requestAnimationFrame(check)
  }

  function sample() {
    frame = 0
    dispatch({ type: 'scroll', y: window.scrollY, height })
    if (state.mode === 'navigating') {
      if ('onscrollend' in window) window.cancelAnimationFrame(idleFrame)
      else settleWhenIdle()
    }
  }

  const resize = new ResizeObserver(() => {
    height = header.offsetHeight
  })
  resize.observe(header)

  window.addEventListener(
    'scroll',
    () => {
      if (!frame) frame = window.requestAnimationFrame(sample)
    },
    { passive: true, signal }
  )
  window.addEventListener('scrollend', settle, { signal })
  header.addEventListener(
    'focusin',
    () => {
      dispatch({ type: 'focus' })
    },
    { signal }
  )
  header.addEventListener(
    'focusout',
    () => {
      dispatch({ type: 'blur', y: window.scrollY })
    },
    { signal }
  )
  header.addEventListener(
    'click',
    (event) => {
      if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
        dispatch({ type: 'navigate' })
        settleWhenIdle()
      }
    },
    { signal }
  )

  return () => {
    controller.abort()
    resize.disconnect()
    window.cancelAnimationFrame(frame)
    window.cancelAnimationFrame(idleFrame)
    header.removeAttribute('data-hidden')
  }
}
