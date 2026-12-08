import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const TEAL = '#0D4F4B';
const NAVY = '#102B46';
const CYAN = '#8BE9E3';

function Glass({ args, position }: { args: [number, number, number]; position: [number, number, number] }) {
  return (
    <mesh position={position}>
      <boxGeometry args={args} />
      <meshStandardMaterial color="#9fdcd8" metalness={0.55} roughness={0.12} transparent opacity={0.62} />
    </mesh>
  );
}

function Building() {
  const floors = [0, 1, 2, 3];
  return (
    <group>
      {/* Main wing */}
      <Glass args={[9, 4.4, 3.2]} position={[0, 2.2, 0]} />
      {floors.map((i) => (
        <mesh key={i} position={[0, 0.1 + i * 1.1, 0]}>
          <boxGeometry args={[9.1, 0.12, 3.3]} />
          <meshStandardMaterial color="#ffffff" roughness={0.6} />
        </mesh>
      ))}
      {/* Central tower */}
      <Glass args={[2.6, 6.6, 2.8]} position={[0, 3.3, -0.2]} />
      <mesh position={[0, 6.7, -0.2]}>
        <boxGeometry args={[2.8, 0.18, 3]} />
        <meshStandardMaterial color={TEAL} roughness={0.5} />
      </mesh>
      {/* Side wing */}
      <Glass args={[3.6, 3.2, 2.6]} position={[-6.2, 1.6, 0.6]} />
      <Glass args={[3.6, 3.2, 2.6]} position={[6.2, 1.6, 0.6]} />
      {/* Entrance canopy */}
      <mesh position={[0, 1.5, 2.1]}>
        <boxGeometry args={[3.6, 0.15, 1.8]} />
        <meshStandardMaterial color={NAVY} roughness={0.4} />
      </mesh>
      {[-1.5, 1.5].map((x) => (
        <mesh key={x} position={[x, 0.75, 2.8]}>
          <cylinderGeometry args={[0.07, 0.07, 1.5, 12]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}
      {/* Teal cross emblem */}
      <mesh position={[0, 5.2, 1.25]}>
        <boxGeometry args={[0.28, 1.0, 0.1]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, 5.2, 1.25]}>
        <boxGeometry args={[1.0, 0.28, 0.1]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

function Trees() {
  const spots = useMemo(() => {
    const out: { p: [number, number, number]; s: number }[] = [];
    const xs = [-11, -9, -7.5, 7.5, 9, 11, -4.2, 4.2, -2.4, 2.4];
    xs.forEach((x, i) => out.push({ p: [x, 0, 3.4 + (i % 3) * 1.2], s: 0.7 + (i % 4) * 0.18 }));
    return out;
  }, []);
  return (
    <group>
      {spots.map((t, i) => (
        <group key={i} position={t.p} scale={t.s}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.1, 0.14, 1, 8]} />
            <meshStandardMaterial color="#6b4f3a" />
          </mesh>
          <mesh position={[0, 1.5, 0]}>
            <icosahedronGeometry args={[0.8, 0]} />
            <meshStandardMaterial color="#2f8f6b" roughness={0.9} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Rig({ active }: { active: boolean }) {
  const target = useRef(new THREE.Vector3());
  useFrame(({ camera, pointer, clock, invalidate }) => {
    const t = clock.elapsedTime;
    const x = Math.sin(t * 0.12) * 1.4 + pointer.x * 1.6;
    const y = 3.2 + Math.sin(t * 0.09) * 0.25 + pointer.y * 0.5;
    camera.position.x += (x - camera.position.x) * 0.04;
    camera.position.y += (y - camera.position.y) * 0.04;
    camera.position.z = 19;
    target.current.set(0, 3, 0);
    camera.lookAt(target.current);
    if (active) invalidate();
  });
  return null;
}

/** Procedural, illustrative hospital campus — NOT a real architectural model. */
export default function HospitalCampusScene({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 3.2, 19], fov: 38 }}
      gl={{ antialias: true, powerPreference: 'low-power' }}
    >
      <color attach="background" args={['#cfeeee']} />
      <fog attach="fog" args={['#dff4f3', 18, 42]} />
      <hemisphereLight args={['#ffffff', '#9ad4c4', 1.0]} />
      <directionalLight position={[8, 12, 8]} intensity={1.7} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#9bd3a8" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 4.6]}>
        <planeGeometry args={[5, 9]} />
        <meshStandardMaterial color="#e7eef0" roughness={0.9} />
      </mesh>
      <Building />
      <Trees />
      <Rig active={active} />
    </Canvas>
  );
}
