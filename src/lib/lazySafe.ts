import { lazy, type ComponentType } from 'react'

/** React.lazy for optional extras (3D scenes): if the chunk can't load, render nothing instead of crashing the app. */
export function lazySafe<P extends object>(load: () => Promise<{ default: ComponentType<P> }>) {
  return lazy(() => load().catch(() => ({ default: (() => null) as ComponentType<P> })))
}
