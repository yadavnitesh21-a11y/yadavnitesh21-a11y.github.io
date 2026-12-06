import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { damp, collectMaterials, applyFade, getGlowTexture } from './util.js'

const ORBITS = [
  { rx: 2.6, ry: 1.0, rot: [0, 0, 0], speed: 1.1 },
  { rx: 2.6, ry: 1.0, rot: [0, 0, Math.PI / 3], speed: 0.9 },
  { rx: 2.6, ry: 1.0, rot: [0, 0, -Math.PI / 3], speed: 1.3 },
]

/**
 * Golden atom: glowing nucleus, three tilted elliptical orbits, one electron each.
 * `tint` is a shared THREE.Color lerped by the scene for route colour changes.
 */
export default function Atom({ position, focused, tint, reduce }) {
  const group = useRef()
  const spin = useRef()
  const nucleusMat = useRef()
  const glowMat = useRef()
  const electrons = useRef([])
  const state = useRef({ f: focused ? 1 : 0, mats: null })

  // Ellipse outlines as line geometry (64 points each, very light)
  const orbitGeos = useMemo(
    () => ORBITS.map((o) => new THREE.BufferGeometry().setFromPoints(new THREE.EllipseCurve(0, 0, o.rx, o.ry).getPoints(96).map((p) => new THREE.Vector3(p.x, p.y, 0)))),
    [],
  )
  const glow = useMemo(() => getGlowTexture(), [])

  useFrame((s, dt) => {
    const st = state.current
    if (!group.current) return
    if (!st.mats) st.mats = collectMaterials(group.current)
    st.f = damp(st.f, focused ? 1 : 0, 3, dt, reduce)
    applyFade(group.current, st.mats, st.f)
    if (nucleusMat.current) nucleusMat.current.color.copy(tint)
    if (glowMat.current) glowMat.current.color.copy(tint)

    const t = reduce ? 1.2 : s.clock.elapsedTime
    if (!reduce && spin.current) spin.current.rotation.y = t * 0.15
    electrons.current.forEach((e, i) => {
      if (!e) return
      const o = ORBITS[i]
      const a = t * o.speed + i * 2.1
      e.position.set(Math.cos(a) * o.rx, Math.sin(a) * o.ry, 0)
    })
  })

  return (
    <group ref={group} position={position}>
      <group ref={spin} rotation={[0.35, 0, 0.15]}>
        {/* nucleus */}
        <mesh>
          <icosahedronGeometry args={[0.3, 3]} />
          <meshBasicMaterial ref={nucleusMat} color="#f5d77a" toneMapped={false} />
        </mesh>
        <sprite scale={[2.2, 2.2, 1]}>
          <spriteMaterial ref={glowMat} map={glow} blending={THREE.AdditiveBlending} depthWrite={false} opacity={0.9} />
        </sprite>
        {ORBITS.map((o, i) => (
          <group key={i} rotation={o.rot}>
            <group rotation={[Math.PI / 2.4, 0, 0]}>
              <line geometry={orbitGeos[i]}>
                <lineBasicMaterial color="#d4af37" opacity={0.55} transparent />
              </line>
              <group ref={(el) => (electrons.current[i] = el)}>
                <mesh>
                  <sphereGeometry args={[0.08, 12, 12]} />
                  <meshBasicMaterial color="#fff3c4" toneMapped={false} />
                </mesh>
                <sprite scale={[0.6, 0.6, 1]}>
                  <spriteMaterial map={glow} color="#f5d77a" blending={THREE.AdditiveBlending} depthWrite={false} opacity={0.8} />
                </sprite>
              </group>
            </group>
          </group>
        ))}
      </group>
    </group>
  )
}
