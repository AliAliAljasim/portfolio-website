import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { SHAPES } from './shapes'

const vertex = /* glsl */ `
  attribute vec3 aTo;
  attribute float aSeed;
  uniform float uMix, uTime, uSwirl, uBurst, uSize, uRatio;
  uniform float uYawA, uYawB, uPitchA, uPitchB, uScaleA, uScaleB;
  uniform float uModeA, uModeB, uLive, uFine;
  uniform vec3 uOffsetA, uOffsetB, uColorA1, uColorA2, uColorB1, uColorB2;
  uniform vec2 uPointer;
  varying vec3 vColor;
  varying float vGlow;

  vec3 turn(vec3 p, float yaw, float pitch) {
    float c = cos(yaw), s = sin(yaw);
    p.xz = mat2(c, -s, s, c) * p.xz;
    c = cos(pitch); s = sin(pitch);
    p.yz = mat2(c, s, -s, c) * p.yz;
    return p;
  }

  // The swirling field from Wren's own animation.
  vec3 flow(vec3 p, float time) {
    return vec3(
      sin(p.y * 2.1 + time) + sin(p.z * 3.7 - time * 0.7),
      sin(p.z * 2.3 + time * 0.8) + sin(p.x * 3.1 + time * 0.5),
      sin(p.x * 2.7 - time * 0.9) + sin(p.y * 3.3 + time * 0.6)) * 0.5;
  }

  // Movement inside a sculpture, in its own coordinates.
  vec3 alive(vec3 p, float mode) {
    float t = uTime;
    if (mode < 0.5) return p;
    if (mode < 1.5) { p.y += sin(p.x * 1.1 - t * 2.4) * 0.06; p.z += cos(p.x * 0.8 - t * 1.8) * 0.3; }           // text ripples
    else if (mode < 2.5) { float tail = smoothstep(1.5, -4.5, p.x); p.y += sin(t * 5.0 + p.x * 1.2) * tail * 0.75; p.x += sin(t * 0.9) * 0.45; p.y += sin(t * 1.7) * 0.2; } // fish swims
    else if (mode < 3.5) p *= 1.0 + sin(p.y * 2.5 - t * 3.0) * 0.045;                                              // globe breathes
    else if (mode < 4.5) p.z += max(0.0, sin(max(abs(p.x), abs(p.y)) * 3.0 - t * 5.0)) * 0.55;                      // chip clock pulse
    else if (mode < 5.5) p.z += sin(t * 2.0 + p.x * 2.0 + p.y) * 0.3;                                               // network sways
    else if (mode < 6.5) p.y += sin(p.x * 1.4 - t * 2.6) * 0.6 + sin(p.z * 1.7 + t * 1.9) * 0.35;                   // waves roll
    else if (mode < 7.5) p.y = -2.7 + (p.y + 2.7) * (1.0 + 0.3 * sin(t * 2.2 + floor((p.x + 4.05) / 1.35) * 0.9));  // bars bounce
    else if (mode < 8.5) p.y += sin(t * 1.6 + p.y * 2.0) * 0.14;                                                   // layers float
    else if (mode < 9.5) p.xy += vec2(sin(t * 0.5 + p.z), cos(t * 0.4 + p.x * 0.3)) * 0.7;                         // dust drifts
    else if (mode < 10.5) { float spin = t * 0.5; p.xy = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * p.xy; } // gear and budget ring turn
    else if (mode < 12.5) {                                                                                        // Wren's orb, as in the app
      float r = length(p), w = t * 0.55, y = p.y / r;
      float a = w * (0.22 + 0.16 * (1.0 - y * y));
      vec3 q = p / r;
      q.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xz;
      q += flow(q * 1.4, w) * 0.34;
      q += flow(q * 2.6 + 4.0, w * 1.64) * 0.14;
      p = normalize(q) * r * (1.0 + 0.012 * sin(w * 0.9));
    }
    else if (length(p.xy) < 3.4) { float spin = -t * 1.6; p.xy = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * p.xy; }  // record spins
    return p;
  }

  void main() {
    vec3 a = turn(mix(position, alive(position, uModeA), max(uLive, step(abs(uModeA - 12.0), 0.5))) * uScaleA, uYawA, uPitchA) + uOffsetA;
    vec3 b = turn(mix(aTo, alive(aTo, uModeB), max(uLive, step(abs(uModeB - 12.0), 0.5))) * uScaleB, uYawB, uPitchB) + uOffsetB;
    float m = smoothstep(0.0, 1.0, clamp(uMix * 1.6 - aSeed * 0.6, 0.0, 1.0));
    vec3 p = mix(a, b, m);

    float flight = sin(m * 3.14159) * uSwirl;
    p += flight * 2.2 * vec3(sin(aSeed * 40.0 + uTime), cos(aSeed * 73.0 + uTime * 0.7), sin(aSeed * 91.0));
    p += 0.07 * (1.0 - uFine * 0.85) * uSwirl * vec3(sin(uTime * 1.7 + aSeed * 60.0), cos(uTime * 1.3 + aSeed * 30.0), 0.0);
    p += uBurst * (aSeed * 3.0) * normalize(p - mix(uOffsetA, uOffsetB, m) + 0.001);

    vec2 away = p.xy - uPointer;
    float push = smoothstep(1.7, 0.0, length(away));
    p.xy += normalize(away + 0.001) * push * 0.85;

    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * view;
    float spark = step(0.985, aSeed);
    gl_PointSize = uSize * uRatio * (0.55 + fract(aSeed * 17.0) + spark * 1.8 * (1.0 - uFine)) * (1.0 - uFine * 0.28) * (14.0 / -view.z);
    float shade = fract(aSeed * 7.0);
    vColor = mix(mix(uColorA1, uColorA2, shade), mix(uColorB1, uColorB2, shade), m);
    vColor += spark * 0.5 + push * 0.5;
    // The orb's far side is dimmer, which is what makes it read as a sphere.
    float orbness = mix(step(abs(uModeA - 12.0), 0.5), step(abs(uModeB - 12.0), 0.5), m);
    float depth = clamp((p.z - mix(uOffsetA.z, uOffsetB.z, m)) / 7.0 + 0.5, 0.0, 1.0);
    vColor *= mix(1.0, 0.3 + 1.2 * depth * depth, orbness);
    vGlow = 0.6 + 0.4 * sin(uTime * 2.0 + aSeed * 100.0);
  }
`

const fragment = /* glsl */ `
  uniform float uAlpha;
  varying vec3 vColor;
  varying float vGlow;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, smoothstep(0.5, 0.15, d) * uAlpha * (0.55 + 0.45 * vGlow));
  }
`

const MODES = { name: 1, hello: 1, fish: 2, globe: 3, chip: 4, network: 5, waves: 6, bars: 7, layers: 8, dust: 9, gear: 10, book: 8, donut: 10, starling: 8, wren: 12, vinyl: 13 }
const lerp = (a, b, t) => a + (b - a) * t

const smooth = (t) => t * t * (3 - 2 * t)

// `stage` says what to show: { key, shape, side, colors, alpha, lift, size }.
// Whenever its key changes the particles fly from what is on screen to the new sculpture.
export default function ParticleScene({ stage }) {
  const host = useRef(null)
  const wanted = useRef(stage)
  wanted.current = stage

  useEffect(() => {
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
    } catch {
      document.documentElement.classList.add('no-webgl')
      return undefined
    }
    const node = host.current
    node.appendChild(renderer.domElement)

    const isStill = () => document.documentElement.dataset.motion === 'off'
    const narrow = window.innerWidth < 800
    const count = narrow ? 9000 : 22000
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.z = 14
    const scene = new THREE.Scene()

    const geometry = new THREE.BufferGeometry()
    const from = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
    const to = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
    const seeds = Float32Array.from({ length: count }, (_, i) => (i * 0.6180339887) % 1)
    geometry.setAttribute('position', from)
    geometry.setAttribute('aTo', to)
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))

    const uniforms = {
      uMix: { value: 0 }, uTime: { value: 0 }, uSwirl: { value: 1 }, uBurst: { value: 0 }, uAlpha: { value: 1 },
      uSize: { value: narrow ? 2.1 : 2.3 }, uRatio: { value: 1 },
      uYawA: { value: 0 }, uYawB: { value: 0 }, uPitchA: { value: 0 }, uPitchB: { value: 0 },
      uScaleA: { value: 1 }, uScaleB: { value: 1 },
      uModeA: { value: 9 }, uModeB: { value: 9 }, uLive: { value: 1 }, uFine: { value: 0 },
      uOffsetA: { value: new THREE.Vector3() }, uOffsetB: { value: new THREE.Vector3() },
      uColorA1: { value: new THREE.Color('#f6f1ea') }, uColorA2: { value: new THREE.Color('#e0a458') },
      uColorB1: { value: new THREE.Color() }, uColorB2: { value: new THREE.Color() },
      uPointer: { value: new THREE.Vector2(99, 99) }
    }
    const material = new THREE.ShaderMaterial({
      uniforms, vertexShader: vertex, fragmentShader: fragment,
      transparent: true, depthWrite: false, depthTest: false
    })
    const points = new THREE.Points(geometry, material)
    points.frustumCulled = false
    scene.add(points)

    const clouds = {}
    const cloud = (name) => (clouds[name] ??= SHAPES[name](count))

    const view = { w: 1, h: 1 }
    let prev = { shape: 'dust', side: 'center', colors: ['#f6f1ea', '#e0a458'], alpha: 1, lift: 0, size: 1 }
    let next = null
    let mix = 0
    let last = performance.now()
    let frame = 0
    let spin = 0
    let velocity = 0
    let drag = null
    const mouse = { x: 0, y: 0 }

    const resize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(ratio)
      renderer.setSize(width, height, false)
      uniforms.uRatio.value = ratio
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      view.h = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      view.w = view.h * camera.aspect
    }

    // Where a sculpture sits, given the shape of the screen. Writes the offset, returns the scale.
    const place = (stop, offset) => {
      if (stop.side === 'center') {
        offset.set(0, view.h * stop.lift, 0)
        return Math.min(1.25, (view.w * 0.92) / 10) * stop.size
      }
      if (camera.aspect <= 0.95) {
        offset.set(0, view.h * 0.23, 0)
        return Math.min(0.68, (view.w * 0.82) / 9)
      }
      offset.set(view.w * (stop.side === 'left' ? -0.23 : 0.23), 0.2, 0)
      return Math.min(0.95, (view.w * 0.46) / 8.4)
    }

    const pose = (stop, time) => {
      if (stop.shape === 'globe') return [time * 0.6 + spin, 0.25]
      if (stop.shape === 'chip') return [Math.sin(time * 0.7) * 0.7 + spin, -0.55]
      if (stop.shape === 'layers') return [time * 0.45 + spin, 0.5]
      if (stop.shape === 'waves') return [-0.5 + Math.sin(time * 0.3) * 0.2 + spin, 0.45]
      if (stop.shape === 'gear') return [Math.sin(time * 0.6) * 0.5 + spin, -0.25]
      if (stop.shape === 'dust') return [time * 0.05, 0]
      if (stop.shape === 'vinyl') return [Math.sin(time * 0.5) * 0.25 + spin, -0.5]
      if (stop.shape === 'donut') return [Math.sin(time * 0.6) * 0.35 + spin, -0.55]
      if (stop.shape === 'book' || stop.shape === 'starling') return [Math.sin(time * 0.9) * 0.55 + spin, 0.05]
      if (stop.side === 'center') return [Math.sin(time * 0.4) * 0.08 + spin * 0.4, 0]
      return [Math.sin(time * 0.8) * (stop.shape === 'network' ? 0.75 : 0.3) + spin, 0.1]
    }

    // Start a flight to a new sculpture from wherever the particles are now.
    const retarget = (stop) => {
      if (next) {
        const a = from.array
        const b = to.array
        for (let i = 0; i < count; i++) {
          const m = smooth(THREE.MathUtils.clamp(mix * 1.6 - seeds[i] * 0.6, 0, 1))
          for (let k = i * 3; k < i * 3 + 3; k++) a[k] += (b[k] - a[k]) * m
        }
        if (mix > 0.5) prev = next
      } else {
        from.array.set(cloud('dust'))
      }
      next = stop
      to.array.set(cloud(stop.shape))
      from.needsUpdate = to.needsUpdate = true
      mix = 0
      document.documentElement.style.setProperty('--tint-live', stop.colors[0])
    }

    const draw = (now) => {
      frame = requestAnimationFrame(draw)
      const step = Math.min(0.05, (now - last) / 1000)
      last = now
      const target = wanted.current
      if (!next || target.key !== next.key) retarget(target)

      const reduced = isStill()
      const time = reduced ? 0 : now / 1000
      mix = reduced ? 1 : Math.min(1, mix + step / 1.5)

      uniforms.uMix.value = mix
      uniforms.uTime.value = time
      uniforms.uLive.value = reduced ? 0 : 1
      uniforms.uSwirl.value = reduced ? 0 : 1
      uniforms.uBurst.value = reduced ? 0 : uniforms.uBurst.value * 0.94
      uniforms.uScaleA.value = place(prev, uniforms.uOffsetA.value)
      uniforms.uScaleB.value = place(next, uniforms.uOffsetB.value)
      uniforms.uModeA.value = MODES[prev.shape]
      uniforms.uFine.value = lerp(MODES[prev.shape] === 1 ? 1 : 0, MODES[next.shape] === 1 ? 1 : 0, mix)
      uniforms.uModeB.value = MODES[next.shape]
      ;[uniforms.uYawA.value, uniforms.uPitchA.value] = pose(prev, time)
      ;[uniforms.uYawB.value, uniforms.uPitchB.value] = pose(next, time)
      uniforms.uColorA1.value.set(prev.colors[0])
      uniforms.uColorA2.value.set(prev.colors[1])
      uniforms.uColorB1.value.set(next.colors[0])
      uniforms.uColorB2.value.set(next.colors[1])
      uniforms.uAlpha.value = lerp(prev.alpha, next.alpha, mix) * (camera.aspect > 0.95 ? 1 : 0.85)

      if (!drag) {
        spin += velocity
        velocity *= 0.94
        spin *= 0.985
      }
      camera.position.x = lerp(camera.position.x, reduced ? 0 : mouse.x * 0.8, 0.04)
      camera.position.y = lerp(camera.position.y, reduced ? 0 : mouse.y * 0.5, 0.04)
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
    }

    const move = (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1
      mouse.y = 1 - (event.clientY / window.innerHeight) * 2
      if (event.pointerType === 'mouse' && !isStill()) uniforms.uPointer.value.set((mouse.x * view.w) / 2, (mouse.y * view.h) / 2)
      if (drag !== null) {
        velocity = (event.clientX - drag) * 0.006
        spin += velocity
        drag = event.clientX
      }
    }
    const down = (event) => {
      if (event.target.closest('a, button, input, textarea, label, [role="dialog"], .card, .orbit')) return
      if (event.pointerType === 'mouse') drag = event.clientX
      if (!isStill()) uniforms.uBurst.value = 0.9
    }
    const up = () => { drag = null }
    const leave = () => uniforms.uPointer.value.set(99, 99)

    let dead = false
    resize()
    document.fonts.load('232px Anton').finally(() => {
      if (!dead) frame = requestAnimationFrame(draw)
    })
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.addEventListener('pointerleave', leave)

    return () => {
      dead = true
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('pointerleave', leave)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div className="scene" ref={host} aria-hidden="true" />
}
