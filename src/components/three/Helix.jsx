import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { damp, collectMaterials, applyFade } from './util.js'

/** Floating gold torus knot with a faint wireframe shell. Focus for Books and Creator. */
export default function Helix({ position, focused, reduce, mobile }) {
  const group = useRef()
  const knot = useRef()
  const state = useRef({ f: focused ? 1 : 0, mats: null })

  useFrame((s, dt) => {
    const st = state.current
    if (!group.current) return
    if (!st.mats) st.mats = collectMaterials(group.current)
    st.f = damp(st.f, focused ? 1 : 0, 3, dt, reduce)
    applyFade(group.current, st.mats, st.f)
    if (!reduce && knot.current && st.f > 0.01) {
      knot.current.rotation.x += dt * 0.12
      knot.current.rotation.y += dt * 0.18
    }
  })

  const seg = mobile ? [140, 12] : [240, 18]
  return (
    <group ref={group} position={position}>
      <Float enabled={!reduce} speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
        <group ref={knot}>
          <mesh>
            <torusKnotGeometry args={[1.3, 0.28, seg[0], seg[1], 2, 3]} />
            <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.28} emissive="#3a2a05" />
          </mesh>
          <mesh scale={1.04}>
            <torusKnotGeometry args={[1.3, 0.3, 90, 8, 2, 3]} />
            <meshBasicMaterial color="#f5d77a" wireframe opacity={0.12} transparent />
          </mesh>
        </group>
      </Float>
    </group>
  )
}
