import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { damp } from './util.js'

// Two point sources emit circular waves; the surface shows their sum, so you see
// the classic bright and dark interference fringes (like Young's experiment in water).
const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uS1;
  uniform vec2 uS2;
  varying float vH;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float k = 2.4;    // wave number
    float w = 1.6;    // angular frequency
    float r1 = distance(p.xy, uS1);
    float r2 = distance(p.xy, uS2);
    float h = sin(k * r1 - w * uTime) / (1.0 + 0.15 * r1)
            + sin(k * r2 - w * uTime) / (1.0 + 0.15 * r2);
    vH = h;
    p.z += h * 0.22;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`
const fragment = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uGold;
  uniform vec3 uPurple;
  varying float vH;
  varying vec2 vUv;
  void main() {
    float t = smoothstep(-1.2, 1.6, vH);
    vec3 col = mix(uPurple, uGold, t * t);
    // fade the edges into the background
    float edge = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x)
               * smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
    gl_FragColor = vec4(col, (0.15 + 0.6 * t) * edge * uOpacity);
  }
`

/** Wave-interference ripple plane (custom ShaderMaterial). Focus for the teaching pages. */
export default function WavePlane({ position, focused, reduce, segments = 140 }) {
  const mesh = useRef()
  const f = useRef(focused ? 1 : 0)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: f.current },
      uS1: { value: new THREE.Vector2(-2.2, 2) },
      uS2: { value: new THREE.Vector2(2.2, 2) },
      uGold: { value: new THREE.Color('#d4af37') },
      uPurple: { value: new THREE.Color('#2b1055') },
    }),
    [],
  )

  useFrame((s, dt) => {
    f.current = damp(f.current, focused ? 1 : 0, 3, dt, reduce)
    uniforms.uOpacity.value = f.current
    if (mesh.current) mesh.current.visible = f.current > 0.01
    if (!reduce && f.current > 0.01) uniforms.uTime.value += dt
    else if (reduce) uniforms.uTime.value = 1.0 // static frame
  })

  return (
    <mesh ref={mesh} position={position} rotation={[-Math.PI / 2.3, 0, 0]}>
      <planeGeometry args={[22, 22, segments, segments]} />
      <shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
    </mesh>
  )
}
