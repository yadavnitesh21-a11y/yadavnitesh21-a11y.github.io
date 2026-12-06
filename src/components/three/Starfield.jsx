import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getGlowTexture } from './util.js'

/**
 * Always-on drifting gold particle field with depth. The whole field leans
 * toward the mouse for a parallax feel. Fewer particles on mobile.
 */
export default function Starfield({ count = 1600, reduce }) {
  const ref = useRef()
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const gold = new THREE.Color('#d4af37'), light = new THREE.Color('#f5d77a'), ivory = new THREE.Color('#f4efe6'), c = new THREE.Color()
    for (let i = 0; i < count; i++) {
      // shell between radius 14 and 60 so stars never sit inside the objects
      const r = 14 + Math.random() * 46
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.7, r * Math.cos(ph)], i * 3)
      const m = Math.random()
      c.copy(m < 0.5 ? gold : m < 0.85 ? light : ivory)
      col.set([c.r, c.g, c.b], i * 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    return g
  }, [count])
  const tex = useMemo(() => getGlowTexture(), [])

  useFrame((s, dt) => {
    if (!ref.current || reduce) return
    ref.current.rotation.y += dt * 0.008 // slow drift
    // mouse parallax (pointer is -1..1)
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, s.pointer.y * 0.06, 2, dt)
    ref.current.rotation.z = THREE.MathUtils.damp(ref.current.rotation.z, -s.pointer.x * 0.04, 2, dt)
  })

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.35} map={tex} vertexColors transparent opacity={0.75} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  )
}
