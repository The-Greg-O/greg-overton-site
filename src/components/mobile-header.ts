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
  const supportsScrollEnd = Reflect.has(window, 'onscrollend')
  let height = header.offsetHeight
  let frame = 0
  let idleTimer: number | undefined
  let state: HeaderState = header.matches(':focus-within')
    ? { mode: 'focused' }
    : { mode: 'shown', low: window.scrollY }

  header.dataset['mode'] = state.mode

  function dispatch(event: HeaderEvent) {
    const next = updateHeader(state, event)
    if (next.mode !== state.mode) header.dataset['mode'] = next.mode
    state = next
  }

  function settle() {
    window.clearTimeout(idleTimer)
    if (state.mode === 'navigating') dispatch({ type: 'settle', y: window.scrollY })
  }

  function sample() {
    frame = 0
    dispatch({ type: 'scroll', y: window.scrollY, height })
  }

  function onScroll() {
    if (state.mode === 'navigating') {
      window.clearTimeout(idleTimer)
      if (!supportsScrollEnd) idleTimer = window.setTimeout(settle, 200)
    }
    if (!frame) frame = window.requestAnimationFrame(sample)
  }

  const resize = new ResizeObserver(() => {
    height = header.offsetHeight
  })
  resize.observe(header)

  window.addEventListener('scroll', onScroll, { passive: true, signal })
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
        window.clearTimeout(idleTimer)
        idleTimer = window.setTimeout(settle, 750)
      }
    },
    { signal }
  )

  return () => {
    controller.abort()
    resize.disconnect()
    window.cancelAnimationFrame(frame)
    window.clearTimeout(idleTimer)
    delete header.dataset['mode']
  }
}
