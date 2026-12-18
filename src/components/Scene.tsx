import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, MeshTransmissionMaterial, Sparkles } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { scrollState } from '../lib/scroll'

/** Where the ring sits for each section, in order of SECTION_IDS. */
type Pose = { pos: [number, number, number]; scale: number; spin: number; spread: number }
const POSES: Pose[] = [
  { pos: [1.85, 0.05, 0], scale: 1.0, spin: 1, spread: 1 }, // hero
  { pos: [-3.1, -0.6, -2.4], scale: 1.15, spin: 0.6, spread: 1.2 }, // about
  { pos: [0, 0.1, -3.4], scale: 1.9, spin: 1.6, spread: 2.1 }, // skills
  { pos: [2.9, 1.35, -2.6], scale: 0.75, spin: 0.8, spread: 0.9 }, // work
  { pos: [-2.4, 0.9, -1.4], scale: 0.9, spin: 1.0, spread: 1.1 }, // credentials
  { pos: [2.7, 1.0, -2.2], scale: 1.05, spin: 1.2, spread: 1.3 }, // contact
]

const tmpA = new THREE.Vector3()
const tmpB = new THREE.Vector3()

function samplePose(section: number, mobile: boolean, aspect = 0.5) {
  const i = Math.min(POSES.length - 1, Math.floor(section))
  const j = Math.min(POSES.length - 1, i + 1)
  const raw = section - i
  // ease in-out so the ring settles inside each section
  const t = raw * raw * (3 - 2 * raw)
  const a = POSES[i]
  const b = POSES[j]
  tmpA.set(...a.pos)
  tmpB.set(...b.pos)
  tmpA.lerp(tmpB, t)
  let mScale = 1
  let mAway = 0
  if (mobile) {
    // On phones the ring rests in a top corner after the opening screen,
    // small and set back, so it never sits behind the text.
    const away = Math.min(1, Math.max(0, (section - 0.35) / 0.4))
    const side = section < 1.5 || (section >= 2.5 && section < 3.5) || section >= 4.5 ? 1 : -1
    const hx = tmpA.x * 0.28
    const hy = tmpA.y * 0.5 + 1.45
    tmpA.set(
      THREE.MathUtils.lerp(hx, side * (1.05 + Math.max(0, aspect - 0.46) * 2.2), away),
      THREE.MathUtils.lerp(hy, 2.05, away),
      THREE.MathUtils.lerp(tmpA.z - 1.2, -3.2, away),
    )
    mAway = away
  }
  return {
    pos: tmpA,
    scale: THREE.MathUtils.lerp(THREE.MathUtils.lerp(a.scale, b.scale, t) * mScale, 0.62, mAway),
    spin: THREE.MathUtils.lerp(a.spin, b.spin, t),
    spread: THREE.MathUtils.lerp(a.spread, b.spread, t),
  }
}

/** A soft navy field with drifting coral and blue light, for the glass to bend. */
function Backdrop() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uScroll: { value: 0 } },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime; uniform float uScroll;
          varying vec2 vUv;
          float blob(vec2 uv, vec2 c, float r) { float d = length(uv - c); return smoothstep(r, 0.0, d); }
          void main() {
            vec2 uv = vUv;
            vec3 navyDeep = vec3(0.027, 0.055, 0.153);
            vec3 navy = vec3(0.055, 0.106, 0.270);
            vec3 coral = vec3(1.0, 0.42, 0.357);
            vec3 blue = vec3(0.24, 0.38, 0.85);
            vec3 col = mix(navyDeep, navy, smoothstep(0.0, 1.0, uv.y * 0.9 + 0.05));
            float t = uTime * 0.05;
            vec2 c1 = vec2(0.72 + 0.08 * sin(t * 1.3), 0.62 + 0.06 * cos(t) - uScroll * 0.04);
            vec2 c2 = vec2(0.22 + 0.06 * cos(t * 0.9), 0.30 + 0.07 * sin(t * 1.1) + uScroll * 0.03);
            vec2 c3 = vec2(0.50 + 0.10 * sin(t * 0.7), 0.88);
            col += coral * blob(uv, c1, 0.30) * 0.30;
            col += coral * blob(uv, c2, 0.22) * 0.12;
            col += blue * blob(uv, c3, 0.50) * 0.22;
            // faint vignette
            float v = smoothstep(1.1, 0.35, length(uv - 0.5));
            col *= mix(0.72, 1.0, v);
            gl_FragColor = vec4(col, 1.0);
          }
        `,
        depthWrite: false,
      }),
    [],
  )
  useFrame((state) => {
    mat.uniforms.uTime.value = state.clock.elapsedTime
    mat.uniforms.uScroll.value = scrollState.section
  })
  return (
    <mesh position={[0, 0, -9]} scale={[40, 24, 1]} material={mat}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  )
}

type OrbitSpec = { radius: number; tilt: THREE.Euler; speed: number; phase: number; size: number; coral: boolean }

function Orbiters({ group }: { group: React.RefObject<THREE.Group | null> }) {
  const specs = useMemo<OrbitSpec[]>(() => {
    const out: OrbitSpec[] = []
    for (let i = 0; i < 9; i++) {
      out.push({
        radius: 1.7 + (i % 3) * 0.35,
        tilt: new THREE.Euler(0.4 + i * 0.37, i * 0.83, 0.2 * i),
        speed: 0.25 + (i % 4) * 0.08,
        phase: i * 1.7,
        size: i % 3 === 0 ? 0.075 : 0.045,
        coral: i % 3 === 0,
      })
    }
    return out
  }, [])
  const refs = useRef<(THREE.Mesh | null)[]>([])
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    const spread = group.current?.userData.spread ?? 1
    specs.forEach((s, i) => {
      const m = refs.current[i]
      if (!m) return
      const a = t * s.speed + s.phase
      v.set(Math.cos(a) * s.radius * spread, 0, Math.sin(a) * s.radius * spread).applyEuler(s.tilt)
      m.position.copy(v)
    })
  })
  return (
    <>
      {specs.map((s, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el }}>
          <sphereGeometry args={[s.size, 24, 24]} />
          <meshStandardMaterial
            color={s.coral ? '#ff6b5b' : '#e9edfb'}
            emissive={s.coral ? '#ff6b5b' : '#8ea6ff'}
            emissiveIntensity={s.coral ? 1.6 : 0.5}
            roughness={0.3}
          />
        </mesh>
      ))}
    </>
  )
}

function Ring({ lite, still }: { lite: boolean; still: boolean }) {
  const holder = useRef<THREE.Group>(null)
  const spinner = useRef<THREE.Group>(null)
  const size = useThree((s) => s.size)
  const mobile = size.width < 760 || size.width / size.height < 0.85
  const spinAcc = useRef(0)

  useFrame((state, delta) => {
    const g = holder.current
    const s = spinner.current
    if (!g || !s) return
    const pose = samplePose(scrollState.section, mobile, size.width / size.height)
    const k = still ? 1 : 1 - Math.pow(0.0015, delta)
    g.position.lerp(pose.pos, k)
    const sc = THREE.MathUtils.lerp(g.scale.x, pose.scale * (mobile ? 0.8 : 1), k)
    g.scale.setScalar(sc)
    g.userData.spread = THREE.MathUtils.lerp(g.userData.spread ?? 1, pose.spread, k)

    if (still) {
      s.rotation.set(1.05, 0.35, 0.2)
      return
    }
    const vel = Math.min(4, Math.abs(scrollState.velocity) * 0.06)
    spinAcc.current += delta * (0.25 * pose.spin + vel)
    s.rotation.x = 1.05 + Math.sin(state.clock.elapsedTime * 0.3) * 0.12 + scrollState.pointerY * 0.15
    s.rotation.y = spinAcc.current * 0.6 + scrollState.pointerX * 0.25
    s.rotation.z = spinAcc.current * 0.25
    g.position.y += Math.sin(state.clock.elapsedTime * 0.8) * 0.04
  })

  return (
    <group ref={holder}>
      <group ref={spinner}>
        <mesh>
          <torusGeometry args={[1, 0.38, lite ? 48 : 96, lite ? 96 : 200]} />
          {lite ? (
            <meshPhysicalMaterial
              transmission={1}
              thickness={0.9}
              roughness={0.06}
              ior={1.35}
              iridescence={0.6}
              iridescenceIOR={1.3}
              clearcoat={1}
              color="#ffe9e4"
              attenuationColor="#ff8a7a"
              attenuationDistance={2.5}
            />
          ) : (
            <MeshTransmissionMaterial
              samples={6}
              resolution={512}
              transmission={1}
              thickness={0.85}
              roughness={0.04}
              ior={1.32}
              chromaticAberration={0.18}
              anisotropicBlur={0.2}
              distortion={0.25}
              distortionScale={0.4}
              temporalDistortion={0.08}
              iridescence={0.7}
              iridescenceIOR={1.25}
              iridescenceThicknessRange={[100, 900]}
              clearcoat={1}
              backside
              backsideThickness={0.4}
              color="#fff1ee"
              attenuationColor="#ff9384"
              attenuationDistance={5}
            />
          )}
        </mesh>
        {/* a thin coral wire that follows the ring, like a signal running through it */}
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[1, 0.012, 8, 220]} />
          <meshBasicMaterial color="#ff6b5b" toneMapped={false} />
        </mesh>
      </group>
      <Orbiters group={holder} />
    </group>
  )
}

function CameraRig({ still }: { still: boolean }) {
  useFrame((state, delta) => {
    if (still) return
    const k = 1 - Math.pow(0.02, delta)
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, scrollState.pointerX * 0.35, k)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, -scrollState.pointerY * 0.22, k)
    state.camera.lookAt(0, 0, -1)
  })
  return null
}

export default function Scene({ lite, still }: { lite: boolean; still: boolean }) {
  return (
    <Canvas
      className="scene-canvas"
      dpr={lite ? [1, 1.5] : [1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 38 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      frameloop={still ? 'demand' : 'always'}
      aria-hidden
    >
      <color attach="background" args={['#081032']} />
      <Backdrop />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, -2, 2]} intensity={18} color="#ff6b5b" />
      <Ring lite={lite} still={still} />
      {!still && <Sparkles count={lite ? 40 : 90} scale={[14, 8, 6]} size={1.6} speed={0.25} opacity={0.5} color="#ffd2ca" />}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 4, -2]} scale={[10, 1.2, 1]} />
        <Lightformer form="ring" intensity={4} color="#ff6b5b" position={[-4, 0, 2]} scale={3} />
        <Lightformer form="rect" intensity={2} color="#6f8cff" position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="circle" intensity={2.5} color="#ffb3a7" position={[2, 3, 4]} scale={2} />
      </Environment>
      <CameraRig still={still} />
    </Canvas>
  )
}
