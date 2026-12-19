// 3D backend: the multi-tenant backend as a glowing core, with the platform APIs and the
// apps it serves orbiting around it. Data packets travel along the links.
import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { CLIENTS, PLATFORMS } from '../data/profile.js';
import { useReducedMotion } from '../components/ui.jsx';

const NODES = [
  ...PLATFORMS.map((p) => ({ ...p, kind: 'api' })),
  ...CLIENTS.map((p) => ({ ...p, kind: 'app' })),
];
const RADIUS = 2.35;
const LABEL_Z = [6, 0]; // keep HTML labels under the sticky header and tabs

function Core({ reduced }) {
  const shell = useRef();
  useFrame((_, dt) => {
    if (reduced || !shell.current) return;
    shell.current.rotation.y += dt * 0.4;
    shell.current.rotation.x += dt * 0.15;
  });
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshStandardMaterial color="#d62976" emissive="#962fbf" emissiveIntensity={0.9} roughness={0.25} metalness={0.3} />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshBasicMaterial color="#fa7e1e" wireframe transparent opacity={0.45} />
      </mesh>
      {/* three tenant rings */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.5, i * 0.7, 0]}>
          <torusGeometry args={[0.92 + i * 0.09, 0.008, 8, 96]} />
          <meshBasicMaterial color={['#feda75', '#4f5bd5', '#d62976'][i]} transparent opacity={0.6} />
        </mesh>
      ))}
      <Html center position={[0, -1.15, 0]} zIndexRange={LABEL_Z}>
        <div className="olabel core">Multi-tenant backend</div>
      </Html>
    </group>
  );
}

function Packet({ to, inbound, offset, reduced }) {
  const ref = useRef();
  const end = useMemo(() => new THREE.Vector3(...to), [to]);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    let t = reduced ? 0.5 : (clock.elapsedTime * 0.35 + offset) % 1;
    if (inbound) t = 1 - t;
    ref.current.position.copy(end).multiplyScalar(t);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.05, 16, 16]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  );
}

function Satellite({ node, pos, index, reduced }) {
  return (
    <>
      <Line points={[[0, 0, 0], pos]} color={node.color} lineWidth={1.6} transparent opacity={0.7} />
      {/* platforms sync both ways; apps send requests in */}
      <Packet to={pos} inbound={node.kind === 'app'} offset={index * 0.17} reduced={reduced} />
      {node.kind === 'api' && <Packet to={pos} inbound offset={index * 0.17 + 0.5} reduced={reduced} />}
      <group position={pos}>
        <mesh>
          <sphereGeometry args={[0.17, 32, 32]} />
          <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.55} roughness={0.3} />
        </mesh>
        <Html center position={[0, 0.38, 0]} zIndexRange={LABEL_Z}>
          <div className="olabel"><i style={{ background: node.color }}>{node.mark}</i>{node.name}</div>
        </Html>
      </group>
    </>
  );
}

// Pull the camera back on narrow (portrait) canvases so every label stays in frame.
function FitCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const aspect = size.width / size.height;
    const k = aspect < 1.25 ? 1.25 / aspect : 1;
    camera.position.set(0, 1.7 * k, 7.4 * k);
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

function Scene({ reduced }) {
  const ring = useRef();
  const positions = useMemo(
    () => NODES.map((_, i) => {
      const a = (i / NODES.length) * Math.PI * 2;
      return [Math.cos(a) * RADIUS, i % 2 ? 0.45 : -0.35, Math.sin(a) * RADIUS];
    }),
    [],
  );
  useFrame((_, dt) => { if (!reduced && ring.current) ring.current.rotation.y += dt * 0.12; });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 0, 0]} intensity={10} color="#d62976" />
      <directionalLight position={[3, 5, 4]} intensity={1.2} />
      <Core reduced={reduced} />
      <group ref={ring}>
        {NODES.map((n, i) => <Satellite key={n.name} node={n} pos={positions[i]} index={i} reduced={reduced} />)}
      </group>
      <Sparkles count={70} scale={[8, 4, 8]} size={2.2} speed={reduced ? 0 : 0.3} color="#feda75" opacity={0.7} />
    </>
  );
}

export default function BackendOrbit({ active }) {
  const reduced = useReducedMotion();
  const touch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.7, 7.4], fov: 42 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true }}
      aria-label="3D diagram of the multi-tenant backend and its integrations"
    >
      <FitCamera />
      <Scene reduced={reduced} />
      {/* drag to rotate on desktop; on touch screens the page keeps scrolling normally */}
      <OrbitControls enabled={!touch} enableZoom={false} enablePan={false} rotateSpeed={0.6} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
    </Canvas>
  );
}
