import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { damp, collectMaterials, applyFade } from './util.js'

/**
 * Rotating wireframe crystal: a 2 x 2 x 2 block of FCC cells (the cation frame
 * of a spinel), drawn as gold points with nearest neighbour bonds.
 */
export default function Lattice({ position, focused, reduce }) {
  const group = useRef()
  const state = useRef({ f: focused ? 1 : 0, mats: null })

  const { points, edges } = useMemo(() => {
    const a = 1.4, n = 2, pts = []
    const seen = new Set()
    const add = (x, y, z) => {
      const k = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`
      if (!seen.has(k)) { seen.add(k); pts.push(new THREE.Vector3(x, y, z)) }
    }
    // FCC basis: corners plus face centres
    const basis = [[0, 0, 0], [0.5, 0.5, 0], [0.5, 0, 0.5], [0, 0.5, 0.5]]
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) for (let k = 0; k <= n; k++)
      basis.forEach(([bx, by, bz]) => {
        const x = i + bx, y = j + by, z = k + bz
        if (x <= n && y <= n && z <= n) add(x * a, y * a, z * a)
      })
    const c = (n * a) / 2
    pts.forEach((p) => p.subScalar(c)) // centre on origin
    // bonds between nearest neighbours (distance a / sqrt 2)
    const nn = a / Math.SQRT2 + 0.01, seg = []
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        if (pts[i].distanceTo(pts[j]) < nn) seg.push(pts[i], pts[j])
    return {
      points: new THREE.BufferGeometry().setFromPoints(pts),
      edges: new THREE.BufferGeometry().setFromPoints(seg),
    }
  }, [])

  useFrame((s, dt) => {
    const st = state.current
    if (!group.current) return
    if (!st.mats) st.mats = collectMaterials(group.current)
    st.f = damp(st.f, focused ? 1 : 0, 3, dt, reduce)
    applyFade(group.current, st.mats, st.f)
    if (!reduce && st.f > 0.01) {
      group.current.rotation.y += dt * 0.25
      group.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.2) * 0.25 + 0.4
    }
  })

  return (
    <group ref={group} position={position} rotation={[0.5, 0.6, 0]}>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#d4af37" opacity={0.35} transparent />
      </lineSegments>
      <points geometry={points}>
        <pointsMaterial color="#f5d77a" size={0.14} sizeAttenuation opacity={1} transparent depthWrite={false} />
      </points>
    </group>
  )
}
