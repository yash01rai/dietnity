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
  density?: Density
  spinDir?: 1 | -1
  spinDur?: number
}

const VIBES: Record<Vibe, { col: [number, number, number]; back: number }> = {
  Ad:        { col: [1.0, 1.0, 1.0],   back: 0.12 },
  Blueprint: { col: [0.55, 0.80, 1.0], back: 0.20 },
  Ghost:     { col: [0.82, 0.96, 1.0], back: 0.03 },
}

export function DietCokeCan({
  width,
  height,
  vibe = 'Ad',
  energy = 60,
  density = 'Structural',
  spinDir = 1,
  spinDur = 18,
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

    const lineMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor:     { value: new THREE.Vector3(1, 1, 1) },
        uBackAlpha: { value: 0.12 },
      },
      vertexShader: `
        varying float vViewZ;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewZ = mv.z;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uBackAlpha;
        varying float vViewZ;
        void main() {
          float t = smoothstep(-6.65, -5.35, vViewZ);
          gl_FragColor = vec4(uColor, mix(uBackAlpha, 1.0, t));
        }
      `,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    })

    const canGroup = new THREE.Group()
    scene.add(canGroup)

    const mkRing = (y: number, r: number, segs = 128) => {
      const pts = Array.from({ length: segs + 1 }, (_, i) => {
        const a = (i / segs) * Math.PI * 2
        return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)
      })
      return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat)
    }
    const mkLine = (pts: THREE.Vector3[]) =>
      new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat)

    const R = 0.5
    const profile: [number, number][] = [
      [-1.40, 0.001],
      [-1.40, 0.220],
      [-1.380, 0.440],
      [-1.300, R],
      [-1.255, R],
      [ 1.010, R],
      [ 1.075, 0.488],
      [ 1.175, 0.440],
      [ 1.260, 0.396],
      [ 1.300, 0.388],
      [ 1.300, 0.001],
    ]

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      canGroup.add(mkLine(
        profile.map(([y, r]) => new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r))
      ))
    }

    canGroup.add(mkRing(-1.40, 0.220))
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2
      canGroup.add(mkLine([
        new THREE.Vector3(0, 1.30, 0),
        new THREE.Vector3(Math.cos(a) * 0.388, 1.30, Math.sin(a) * 0.388),
      ]))
    }
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2
      canGroup.add(mkLine([
        new THREE.Vector3(0, -1.40, 0),
        new THREE.Vector3(Math.cos(a) * 0.220, -1.40, Math.sin(a) * 0.220),
      ]))
    }

    const rBase = [mkRing(-0.82, R), mkRing(0.82, R)]
    const rStructural = [
      mkRing(-1.255, R),
      mkRing( 1.010, R),
      mkRing( 1.260, 0.396),
      mkRing( 1.300, 0.388),
    ]
    const rGrid: THREE.Line[] = []
    for (let y = -1.10; y <= 1.01; y += 0.22) {
      rGrid.push(mkRing(parseFloat(y.toFixed(3)), R))
    }
    rGrid.push(mkRing(1.075, 0.488))
    rGrid.push(mkRing(1.175, 0.440))
    ;[...rBase, ...rStructural, ...rGrid].forEach(r => canGroup.add(r))

    // Logo
    const LW = 2048, LH = 1024
    const logoCvs = document.createElement('canvas')
    logoCvs.width = LW; logoCvs.height = LH
    const lc = logoCvs.getContext('2d')!
    lc.clearRect(0, 0, LW, LH)
    lc.save()
    lc.font = 'italic bold 92px Georgia, serif'
    lc.fillStyle = '#CC0000'
    lc.textAlign = 'center'
    lc.textBaseline = 'alphabetic'
    lc.fillText('Diet', LW * 0.5 + 210, LH * 0.31)
    lc.restore()
    lc.save()
    lc.font = '700 370px "Dancing Script","Brush Script MT",cursive'
    lc.strokeStyle = '#CC0000'
    lc.lineWidth = 24
    lc.lineJoin = 'round'
    lc.textAlign = 'center'
    lc.textBaseline = 'middle'
    lc.strokeText('Coke', LW * 0.5, LH * 0.63)
    lc.fillStyle = '#CC0000'
    lc.fillText('Coke', LW * 0.5, LH * 0.63)
    lc.restore()

    const logoTex = new THREE.CanvasTexture(logoCvs)
    logoTex.wrapS = THREE.RepeatWrapping
    logoTex.offset.x = 0.5

    const logoMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(R + 0.003, R + 0.003, 1.80, 128, 1, true),
      new THREE.MeshBasicMaterial({
        map: logoTex,
        transparent: true,
        side: THREE.FrontSide,
        depthTest: false,
        depthWrite: false,
        alphaTest: 0.02,
      })
    )
    logoMesh.position.y = -0.12
    logoMesh.renderOrder = 1
    canGroup.add(logoMesh)

    const vibePreset = VIBES[vibe]
    lineMat.uniforms.uColor.value.set(...vibePreset.col)
    lineMat.uniforms.uBackAlpha.value = vibePreset.back
    logoMesh.visible = vibe === 'Ad'
    rBase.forEach(r => (r.visible = true))
    rStructural.forEach(r => (r.visible = density !== 'Minimal'))
    rGrid.forEach(r => (r.visible = density === 'Grid'))

    const dCtx = displayCanvas.getContext('2d')!
    const eClamped = Math.max(5, Math.min(100, energy))
    // Match HTML rotation rate: rot += energy * 0.00015 per frame; spinDir + spinDur affect direction/speed
    const rotPerFrame = (eClamped * 0.00015) * (18 / Math.max(4, spinDur)) * spinDir
    let rot = 0
    let raf = 0
    let mounted = true

    const animate = () => {
      if (!mounted) return
      raf = requestAnimationFrame(animate)
      rot += rotPerFrame
      canGroup.rotation.y = rot
      renderer.render(scene, camera)

      const gI = 0.22 + eClamped * 0.0038
      const bL = Math.round(10 + eClamped * 0.13)
      const bT = Math.round(3 + eClamped * 0.04)

      dCtx.clearRect(0, 0, NW, NH)
      dCtx.save()
      dCtx.filter = `blur(${bL}px)`
      dCtx.globalAlpha = gI * 0.8
      dCtx.drawImage(threeCanvas, 0, 0, NW, NH)
      dCtx.restore()
      dCtx.save()
      dCtx.filter = `blur(${bT}px)`
      dCtx.globalAlpha = gI
      dCtx.drawImage(threeCanvas, 0, 0, NW, NH)
      dCtx.restore()
      dCtx.drawImage(threeCanvas, 0, 0, NW, NH)
    }
    animate()

    return () => {
      mounted = false
      cancelAnimationFrame(raf)
      renderer.dispose()
      lineMat.dispose()
      logoTex.dispose()
      ;(logoMesh.material as THREE.Material).dispose()
      logoMesh.geometry.dispose()
      canGroup.traverse(obj => {
        const line = obj as THREE.Line
        if (line.geometry) line.geometry.dispose()
      })
      if (threeCanvas.parentNode) threeCanvas.parentNode.removeChild(threeCanvas)
      if (displayCanvas.parentNode) displayCanvas.parentNode.removeChild(displayCanvas)
    }
  }, [width, height, vibe, energy, density, spinDir, spinDur])

  return (
    <div
      ref={hostRef}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    />
  )
}
