'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

type Vibe = 'Ad' | 'Blueprint' | 'Ghost'
type Density = 'Minimal' | 'Structural' | 'Grid'

interface Props {
  width: number
  height: number
  vibe?: Vibe
  energy?: number
  /** Retained for API compatibility; ignored in silhouette mode. */
  density?: Density
  spinDir?: 1 | -1
  spinDur?: number
  /** Initial rotation offset in degrees (used to phase-stagger multiple cans). */
  phaseDeg?: number
}

const VIBES: Record<Vibe, { col: [number, number, number] }> = {
  Ad:        { col: [1.0, 1.0, 1.0] },
  Blueprint: { col: [0.55, 0.80, 1.0] },
  Ghost:     { col: [0.82, 0.96, 1.0] },
}

export function DietCokeCan({
  width,
  height,
  vibe = 'Ad',
  energy = 60,
  spinDir = 1,
  spinDur = 18,
  phaseDeg = 0,
}: Props) {
  const hostRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const NW = Math.max(2, Math.round(width * 2))
    const NH = Math.max(2, Math.round(height * 2))

    const threeCanvas = document.createElement('canvas')
    threeCanvas.width = NW
    threeCanvas.height = NH
    threeCanvas.style.display = 'none'

    const displayCanvas = document.createElement('canvas')
    displayCanvas.width = NW
    displayCanvas.height = NH
    displayCanvas.style.width = '100%'
    displayCanvas.style.height = '100%'
    displayCanvas.style.display = 'block'

    host.appendChild(threeCanvas)
    host.appendChild(displayCanvas)

    const renderer = new THREE.WebGLRenderer({
      canvas: threeCanvas,
      antialias: true,
      alpha: true,
      premultipliedAlpha: false,
    })
    renderer.setSize(NW, NH, false)
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(28, NW / NH, 0.1, 100)
    camera.position.set(0, 0, 6)

    const canGroup = new THREE.Group()
    scene.add(canGroup)

    // ── Slim Diet Coke profile (matches original HTML) ──
    // Open profile (no centerline closing points → no flat top/bottom caps).
    // Tight shoulder so the top slant ends sooner; matches slim Diet Coke 330ml.
    const R = 0.5
    const TOP_Y = 1.190, TOP_R = 0.388
    const BOT_Y = -1.40, BOT_R = 0.220
    const profile: [number, number][] = [
      [BOT_Y,  BOT_R],
      [-1.380, 0.440],
      [-1.300, R],
      [-1.255, R],
      [ 1.080, R],
      [ 1.115, 0.475],
      [ 1.155, 0.420],
      [ 1.180, 0.395],
      [TOP_Y,  TOP_R],
    ]

    // ── Fresnel rim shader: white outline at silhouette, transparent body ──
    const vibePreset = VIBES[vibe]
    const rimMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor:    { value: new THREE.Vector3(...vibePreset.col) },
        uPower:    { value: 2.2 },
        uStrength: { value: 1.15 },
      },
      vertexShader: `
        varying vec3 vNormalView;
        varying vec3 vPosView;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vPosView = mv.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3  uColor;
        uniform float uPower;
        uniform float uStrength;
        varying vec3 vNormalView;
        varying vec3 vPosView;
        void main() {
          vec3 V = normalize(-vPosView);
          float fres = 1.0 - abs(dot(normalize(vNormalView), V));
          // Hard-edge silhouette: only the grazing band renders, flat white.
          if (fres < 0.74) discard;
          gl_FragColor = vec4(uColor, 1.0);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false,
    })

    // LatheGeometry revolves the profile around the Y axis.
    // Three.js wants [x=radius, y, z=0] points.
    const latheProfile = profile.map(([y, r]) => new THREE.Vector2(r, y))
    const lathe = new THREE.LatheGeometry(latheProfile, 128)
    const canMesh = new THREE.Mesh(lathe, rimMat)
    canGroup.add(canMesh)

    // Top rim + bottom base ring as small 3D tori so they pick up the
    // same fresnel silhouette as the body and read as solid white arcs
    // (real cans have a visible rim lip and a base curl).
    const mkRim = (y: number, r: number, tube: number) => {
      const geom = new THREE.TorusGeometry(r, tube, 16, 128)
      const m = new THREE.Mesh(geom, rimMat)
      m.position.y = y
      m.rotation.x = Math.PI / 2
      return m
    }
    canGroup.add(mkRim(TOP_Y, TOP_R, 0.025)) // top rim lip
    canGroup.add(mkRim(BOT_Y, BOT_R, 0.025)) // bottom base curl

    // Height-only 10% reduction; full width/depth.
    canGroup.scale.set(1, 0.9, 1)

    // ── Logo texture (only in 'Ad' vibe) ──
    // Matches modern Diet Coke can layout:
    //   • Bold sans "Coke" sits UP near the top of the can
    //   • Cursive "Diet" tucks upper-right above the 'k'
    //   • Tagline + signature ride low near the bottom
    // All artwork centered horizontally at LW*0.5 so it lands on the
    // camera-facing face of the cylinder and reads without rotation.
    const LW = 2048, LH = 1024
    const logoCvs = document.createElement('canvas')
    logoCvs.width = LW; logoCvs.height = LH
    const lc = logoCvs.getContext('2d')!
    const RED = '#CC0000'
    lc.clearRect(0, 0, LW, LH)

    // "Coke" — heavy modern bold sans, the dominant mark
    lc.save()
    lc.font          = '900 439px "Helvetica Neue", "Arial Black", Helvetica, Arial, sans-serif'
    lc.fillStyle     = RED
    lc.textAlign     = 'center'
    lc.textBaseline  = 'middle'
    lc.fillText('Coke', LW * 0.5, LH * 0.27)
    lc.restore()

    // "Diet" — cursive script, perched upper-right above the 'k/e'
    lc.save()
    lc.font          = '700 173px "Dancing Script","Brush Script MT",cursive'
    lc.fillStyle     = RED
    lc.textAlign     = 'center'
    lc.textBaseline  = 'middle'
    lc.translate(LW * 0.5 + 240, LH * 0.12)
    lc.rotate(-0.05)
    lc.fillText('Diet', 0, 0)
    lc.restore()

    // Tagline — Diet Coke's classic slogan
    lc.save()
    lc.font          = 'italic 52px Georgia, serif'
    lc.fillStyle     = RED
    lc.textAlign     = 'center'
    lc.textBaseline  = 'middle'
    lc.fillText('just for the taste of it.', LW * 0.5, LH * 0.78)
    lc.restore()

    // Signature — "Yash Rai" in matching serif, slightly smaller than tagline
    lc.save()
    lc.font          = '46px Georgia, serif'
    lc.fillStyle     = RED
    lc.textAlign     = 'center'
    lc.textBaseline  = 'middle'
    lc.fillText('Yash Rai', LW * 0.5, LH * 0.86)
    lc.restore()

    const logoTex = new THREE.CanvasTexture(logoCvs)
    logoTex.wrapS = THREE.RepeatWrapping
    logoTex.offset.x = 0.5

    const logoMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(R + 0.003, R + 0.003, 2.20, 128, 1, true),
      new THREE.MeshBasicMaterial({
        map: logoTex,
        transparent: true,
        side: THREE.FrontSide,
        depthTest: false,
        depthWrite: false,
        alphaTest: 0.02,
      })
    )
    // Centered on body so canvas-top → top of can, canvas-bottom → bottom of can.
    logoMesh.position.y = -0.09
    logoMesh.renderOrder = 1
    logoMesh.visible = vibe === 'Ad'
    canGroup.add(logoMesh)

    const dCtx = displayCanvas.getContext('2d')!
    const eClamped = Math.max(5, Math.min(100, energy))
    const rotPerFrame = (eClamped * 0.00015) * (18 / Math.max(4, spinDur)) * spinDir
    let rot = (phaseDeg * Math.PI) / 180
    let raf = 0
    let mounted = true

    const animate = () => {
      if (!mounted) return
      raf = requestAnimationFrame(animate)
      rot += rotPerFrame
      canGroup.rotation.y = rot
      renderer.render(scene, camera)

      dCtx.clearRect(0, 0, NW, NH)
      dCtx.drawImage(threeCanvas, 0, 0, NW, NH)
    }
    animate()

    return () => {
      mounted = false
      cancelAnimationFrame(raf)
      renderer.dispose()
      rimMat.dispose()
      lathe.dispose()
      logoTex.dispose()
      ;(logoMesh.material as THREE.Material).dispose()
      logoMesh.geometry.dispose()
      canGroup.traverse(obj => {
        const mesh = obj as THREE.Mesh
        if (mesh.geometry && mesh !== logoMesh) mesh.geometry.dispose()
      })
      if (threeCanvas.parentNode) threeCanvas.parentNode.removeChild(threeCanvas)
      if (displayCanvas.parentNode) displayCanvas.parentNode.removeChild(displayCanvas)
    }
  }, [width, height, vibe, energy, spinDir, spinDur, phaseDeg])

  return (
    <div
      ref={hostRef}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    />
  )
}
