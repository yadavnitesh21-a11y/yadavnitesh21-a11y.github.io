import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import * as THREE from 'three'
import Atom from './Atom.jsx'
import Lattice from './Lattice.jsx'
import Starfield from './Starfield.jsx'
import WavePlane from './WavePlane.jsx'
import Helix from './Helix.jsx'
import { FOCUS_POS, presetFor } from './presets.js'
import { useIsMobile, usePrefersReducedMotion } from '../../hooks/useMedia.js'

/**
 * Flies the camera to the active preset with damping and lerps the tint colour.
 * Under reduced motion it snaps and asks for a single re-render (frameloop "demand").
 */
function CameraRig({ preset, tint, reduce, mobile }) {
  const { camera, invalidate } = useThree()
  const look = useRef(new THREE.Vector3(...FOCUS_POS[preset.focus]))
  const goalPos = useMemo(() => new THREE.Vector3(), [])
  const goalLook = useMemo(() => new THREE.Vector3(), [])
  const goalTint = useMemo(() => new THREE.Color(), [])

  const computeGoals = () => {
    const fp = FOCUS_POS[preset.focus]
    goalPos.set(...preset.cam)
    if (mobile) goalPos.z += 3 // pull back a bit on narrow screens
    // On desktop aim left of the object so it sits on the right of the text
    // (on Home that puts the atom's orbits around the portrait like a halo)
    const side = mobile ? 0 : preset.side ?? 2.6
    goalLook.set(fp[0] - side, fp[1] - (mobile ? 1.6 : 0), fp[2])
    goalTint.set(preset.tint)
  }

  useEffect(() => {
    computeGoals()
    if (reduce) {
      camera.position.copy(goalPos)
      look.current.copy(goalLook)
      camera.lookAt(look.current)
      tint.copy(goalTint)
      // a few frames so the fade/snap in each object settles
      invalidate(); requestAnimationFrame(() => invalidate())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset, reduce, mobile])

  useFrame((s, dt) => {
    if (reduce) { camera.lookAt(look.current); return }
    const d = Math.min(dt, 0.1)
    const k = 1 - Math.exp(-2.2 * d) // damping factor
    // gentle mouse parallax on top of the goal position
    const px = s.pointer.x * 0.6, py = s.pointer.y * 0.35
    camera.position.x += (goalPos.x + px - camera.position.x) * k
    camera.position.y += (goalPos.y + py - camera.position.y) * k
    camera.position.z += (goalPos.z - camera.position.z) * k
    look.current.lerp(goalLook, k)
    camera.lookAt(look.current)
    tint.lerp(goalTint, k)
  })
  return null
}

/**
 * The single persistent canvas. Mounted once in Layout (outside the routes).
 * The route only changes props, so the WebGL context is never rebuilt.
 */
export default function SceneCanvas({ pathname }) {
  const reduce = usePrefersReducedMotion()
  const mobile = useIsMobile()
  const preset = useMemo(() => presetFor(pathname), [pathname])
  const tint = useMemo(() => new THREE.Color(preset.tint), []) // eslint-disable-line react-hooks/exhaustive-deps
  const f = preset.focus
  const startCam = useMemo(() => {
    const c = [...preset.cam]
    if (mobile) c[2] += 3
    return c
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={reduce ? 'demand' : 'always'}
      camera={{ position: startCam, fov: 50, near: 0.1, far: 200 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
      // Listen on the whole page so mouse parallax works while the canvas sits behind content
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
      aria-hidden="true"
    >
      <fog attach="fog" args={['#05060f', 18, 70]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 6, 8]} intensity={40} color="#f5d77a" />
      <pointLight position={[-18, 6, 2]} intensity={60} color="#f5d77a" />
      <pointLight position={[-14, -3, -2]} intensity={25} color="#8b5cf6" />

      <Starfield count={mobile ? 600 : 1600} reduce={reduce} />
      <Atom position={FOCUS_POS.atom} focused={f === 'atom'} tint={tint} reduce={reduce} />
      <Lattice position={FOCUS_POS.lattice} focused={f === 'lattice'} reduce={reduce} />
      <WavePlane position={FOCUS_POS.wave} focused={f === 'wave'} reduce={reduce} segments={mobile ? 80 : 140} />
      <Helix position={FOCUS_POS.helix} focused={f === 'helix'} reduce={reduce} mobile={mobile} />

      <CameraRig preset={preset} tint={tint} reduce={reduce} mobile={mobile} />
      <AdaptiveDpr pixelated={false} />
    </Canvas>
  )
}
