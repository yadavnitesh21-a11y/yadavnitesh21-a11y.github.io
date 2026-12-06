import * as THREE from 'three'

/**
 * Frame rate independent damping toward a target.
 * Under reduced motion it snaps straight to the target (static frame).
 */
export const damp = (current, target, lambda, dt, snap = false) =>
  snap ? target : THREE.MathUtils.damp(current, target, lambda, Math.min(dt, 0.1))

/** Collect every material inside a group, mark them transparent, remember base opacity. */
export function collectMaterials(root) {
  const mats = []
  root.traverse((o) => {
    const list = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []
    list.forEach((m) => {
      if (m.userData.baseOpacity === undefined) m.userData.baseOpacity = m.opacity ?? 1
      m.transparent = true
      mats.push(m)
    })
  })
  return mats
}

/** Apply a 0..1 visibility factor to a group: opacity, scale and visibility culling. */
export function applyFade(group, mats, f, baseScale = 1) {
  group.visible = f > 0.01
  const s = baseScale * (0.75 + 0.25 * f)
  group.scale.setScalar(s)
  for (const m of mats) {
    if (m.uniforms && m.uniforms.uOpacity) m.uniforms.uOpacity.value = f
    else m.opacity = m.userData.baseOpacity * f
  }
}

/** Radial gradient texture used for soft glows (nucleus, electrons). */
let glowTex
export function getGlowTexture() {
  if (glowTex) return glowTex
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grd.addColorStop(0, 'rgba(255,255,255,1)')
  grd.addColorStop(0.25, 'rgba(255,240,200,0.6)')
  grd.addColorStop(1, 'rgba(255,220,140,0)')
  g.fillStyle = grd
  g.fillRect(0, 0, 128, 128)
  glowTex = new THREE.CanvasTexture(c)
  glowTex.colorSpace = THREE.SRGBColorSpace
  return glowTex
}
