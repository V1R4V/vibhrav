/**
 * Budget for the decorative WebGL scenes (hero sculpture, atmosphere, stadium).
 *
 * Their motion is slow drift, so on phones and low-core machines they draw at
 * 30 fps: the difference is invisible, but it halves GPU work and keeps scrolling
 * smooth. Desktop machines with spare cores keep every frame.
 */
export function sceneFrameInterval(): number {
  if (typeof window === "undefined") return 0
  const coarse = window.matchMedia("(pointer: coarse)").matches
  const cores = navigator.hardwareConcurrency || 8
  return coarse || cores <= 4 ? 1000 / 30 : 0
}

/** True when this frame should be skipped to stay inside the budget. */
export function overBudget(now: number, last: number, interval: number): boolean {
  return interval > 0 && last > 0 && now - last < interval - 4
}

/**
 * Starts non-essential work once the main thread is idle, so building a scene
 * never competes with the first paint or the opening interaction. Returns a
 * cancel function for effect cleanup.
 */
export function whenIdle(run: () => void, timeout = 2000): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(run, { timeout })
    return () => window.cancelIdleCallback(id)
  }
  const id = window.setTimeout(run, 600)
  return () => window.clearTimeout(id)
}
