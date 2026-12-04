import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export interface SceneContext {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
}

/**
 * Creates a transparent WebGL canvas inside the returned ref, sizes it to its container,
 * runs `onFrame` every animation frame and disposes everything on unmount.
 * Honors prefers-reduced-motion by rendering a single still frame.
 */
export function useThreeScene(
  setup: (ctx: SceneContext) => { onFrame: (t: number, dt: number) => void; dispose?: () => void },
  deps: unknown[] = [],
) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return // WebGL unavailable: the page still works without the 3D layer
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 0, 9)
    const { onFrame, dispose } = setup({ scene, camera, renderer })

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host
      renderer.setSize(w, h, false)
      camera.aspect = w / Math.max(h, 1)
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const clock = new THREE.Clock()
    let raf = 0
    const loop = () => {
      const dt = clock.getDelta()
      onFrame(clock.elapsedTime, dt)
      renderer.render(scene, camera)
      if (!still) raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      dispose?.()
      scene.traverse(obj => {
        const mesh = obj as THREE.Mesh
        mesh.geometry?.dispose()
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined
        ;(Array.isArray(mat) ? mat : mat ? [mat] : []).forEach(m => m.dispose())
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

/** Reads a CSS custom property (design token) as a THREE.Color. */
export function tokenColor(name: string, fallback = '#7c7cff') {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return new THREE.Color(v || fallback)
}
