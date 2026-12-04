import * as THREE from 'three'
import { tokenColor, useThreeScene } from './useThreeScene'

const COLORS = ['--accent', '--gold', '--ok', '--orb-2', '--orb-4']

/** One-shot 3D confetti burst of tumbling shapes, used on the results screen for good scores. */
export default function WinBurst({ intensity = 1 }: { intensity?: number }) {
  const ref = useThreeScene(({ scene }) => {
    scene.add(new THREE.AmbientLight(0xffffff, 0.8))
    const light = new THREE.DirectionalLight(0xffffff, 1.5)
    light.position.set(2, 4, 5)
    scene.add(light)

    const geos = [new THREE.TetrahedronGeometry(0.18), new THREE.OctahedronGeometry(0.16), new THREE.BoxGeometry(0.2, 0.2, 0.2)]
    const count = Math.round(70 * intensity)
    const bits = Array.from({ length: count }, (_, i) => {
      const mesh = new THREE.Mesh(
        geos[i % geos.length],
        new THREE.MeshStandardMaterial({ color: tokenColor(COLORS[i % COLORS.length]), roughness: 0.4, metalness: 0.3, transparent: true }),
      )
      const dir = new THREE.Vector3(Math.random() - 0.5, Math.random() * 0.8 + 0.4, Math.random() - 0.5).normalize()
      scene.add(mesh)
      return { mesh, vel: dir.multiplyScalar(4 + Math.random() * 4), spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(6) }
    })

    return {
      onFrame: (t, dt) => {
        bits.forEach(b => {
          b.vel.y -= 6 * dt // gravity
          b.mesh.position.addScaledVector(b.vel, dt)
          b.mesh.rotation.x += b.spin.x * dt
          b.mesh.rotation.y += b.spin.y * dt
          const m = b.mesh.material as THREE.MeshStandardMaterial
          m.opacity = Math.max(0, 1 - t / 3.5)
        })
      },
    }
  }, [intensity])

  return <div ref={ref} className="burst-canvas" aria-hidden="true" />
}
