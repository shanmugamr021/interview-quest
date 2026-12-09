import * as THREE from 'three'
import { TRACKS } from '../../content/questions'
import { levelInfo, trackCompletion, useProgress } from '../../game/store'
import { tokenColor, useThreeScene } from './useThreeScene'

const TRACK_HUES = ['--orb-1', '--orb-2', '--orb-3', '--orb-4', '--orb-5', '--orb-6']

/**
 * 3D progress scene: a central "level core" with one orb per track orbiting it.
 * Orb size and glow grow with that track's completion; the core spins faster as you level up.
 * Re-renders dynamically whenever progress changes.
 */
export default function ProgressOrbs() {
  const p = useProgress()
  const completions = TRACKS.map(t => trackCompletion(p, t.id).pct / 100)
  const level = levelInfo(p.xp).level

  const ref = useThreeScene(({ scene }) => {
    scene.add(new THREE.AmbientLight(0xffffff, 0.6))
    const key = new THREE.PointLight(0xffffff, 40, 30)
    key.position.set(4, 5, 6)
    scene.add(key)

    // Level core: icosahedron + wireframe shell
    const accent = tokenColor('--accent')
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1, 1),
      new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.4, flatShading: true }),
    )
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.45, 1),
      new THREE.MeshBasicMaterial({ color: accent, wireframe: true, transparent: true, opacity: 0.25 }),
    )
    scene.add(core, shell)

    // Track orbs on tilted rings
    const orbs = completions.map((done, i) => {
      const color = tokenColor(TRACK_HUES[i % TRACK_HUES.length])
      const radius = 0.22 + done * 0.38
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 32, 32),
        new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.15 + done * 1.2, roughness: 0.25, metalness: 0.2 }),
      )
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.4 + i * 0.35, 0.006, 8, 120),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.15 + done * 0.5 }),
      )
      const pivot = new THREE.Group()
      pivot.rotation.x = 1.1 + i * 0.12
      pivot.rotation.y = i * 0.5
      pivot.add(ring, orb)
      scene.add(pivot)
      return { orb, pivot, r: 2.4 + i * 0.35, speed: 0.25 + i * 0.05, phase: i * 1.3 }
    })

    // Star dust
    const stars = new THREE.BufferGeometry()
    const pts = new Float32Array(600 * 3).map(() => (Math.random() - 0.5) * 22)
    stars.setAttribute('position', new THREE.BufferAttribute(pts, 3))
    const dust = new THREE.Points(stars, new THREE.PointsMaterial({ size: 0.03, color: accent, transparent: true, opacity: 0.6 }))
    scene.add(dust)

    const spin = 0.2 + Math.min(level, 30) * 0.03
    return {
      onFrame: (t, dt) => {
        core.rotation.x += dt * spin
        core.rotation.y += dt * spin * 1.3
        shell.rotation.y -= dt * 0.15
        core.scale.setScalar(1 + Math.sin(t * 2) * 0.04)
        dust.rotation.y += dt * 0.02
        orbs.forEach(o => {
          const a = t * o.speed + o.phase
          o.orb.position.set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0)
        })
      },
    }
  }, [completions.join(','), level])

  return <div ref={ref} className="orbs-canvas" aria-hidden="true" />
}
