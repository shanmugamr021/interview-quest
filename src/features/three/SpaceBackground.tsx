import * as THREE from 'three'
import { tokenColor, useThreeScene } from './useThreeScene'

/** Fixed full-page starfield that drifts slowly and follows the pointer a little. */
export function SpaceBackground() {
  const ref = useThreeScene(({ scene, camera }) => {
    const count = 450
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 4
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const stars = new THREE.Points(geo, new THREE.PointsMaterial({ color: tokenColor('--accent'), size: 0.07, transparent: true, opacity: 0.55 }))
    scene.add(stars)
    const mouse = { x: 0, y: 0 }
    const move = (e: PointerEvent) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5 }
    addEventListener('pointermove', move)
    return {
      onFrame: (t) => {
        stars.rotation.y = t * 0.02
        stars.rotation.x = t * 0.01
        camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.03
        camera.position.y += (-mouse.y * 0.8 - camera.position.y) * 0.03
      },
      dispose: () => removeEventListener('pointermove', move),
    }
  }, [])
  return <div ref={ref} className="space-bg" aria-hidden="true" />
}
