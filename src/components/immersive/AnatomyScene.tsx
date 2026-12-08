import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type SpecialtyId = 'cardiology' | 'neurology' | 'pulmonology' | 'pediatrics' | 'general';

interface OrganProps {
  id: SpecialtyId;
  active: SpecialtyId;
  color: string;
  children: React.ReactNode;
  position: [number, number, number];
}

/** Highlights the active organ (emissive + opaque) and dims everything else. */
function Organ({ id, active, color, children, position }: OrganProps) {
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const grp = useRef<THREE.Group>(null);
  const isOn = active === id;
  useFrame(() => {
    if (!mat.current || !grp.current) return;
    const tOp = isOn ? 1 : 0.14;
    const tEm = isOn ? 0.75 : 0;
    mat.current.opacity += (tOp - mat.current.opacity) * 0.12;
    mat.current.emissiveIntensity += (tEm - mat.current.emissiveIntensity) * 0.12;
    const s = isOn ? 1.12 : 1;
    grp.current.scale.x += (s - grp.current.scale.x) * 0.1;
    grp.current.scale.y += (s - grp.current.scale.y) * 0.1;
    grp.current.scale.z += (s - grp.current.scale.z) * 0.1;
  });
  return (
    <group ref={grp} position={position}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<any>, {
              children: [
                ...React.Children.toArray((child as React.ReactElement<any>).props.children),
                <meshStandardMaterial
                  key="m"
                  ref={mat}
                  color={color}
                  emissive={color}
                  emissiveIntensity={0}
                  transparent
                  opacity={0.14}
                  roughness={0.5}
                />,
              ],
            })
          : child
      )}
    </group>
  );
}

function Body({ active }: { active: SpecialtyId }) {
  const root = useRef<THREE.Group>(null);
  const shell = useRef<THREE.MeshStandardMaterial[]>([]);
  useFrame(({ clock, pointer }) => {
    if (!root.current) return;
    const t = clock.elapsedTime;
    const targetY = Math.sin(t * 0.35) * 0.35 + pointer.x * 0.5;
    root.current.rotation.y += (targetY - root.current.rotation.y) * 0.05;
    // Pediatrics: show a smaller figure to hint at paediatric care.
    const s = active === 'pediatrics' ? 0.72 : 1;
    root.current.scale.x += (s - root.current.scale.x) * 0.08;
    root.current.scale.y += (s - root.current.scale.y) * 0.08;
    root.current.scale.z += (s - root.current.scale.z) * 0.08;
  });
  const shellMat = (
    <meshStandardMaterial color="#8BE9E3" transparent opacity={0.16} roughness={0.3} metalness={0.2} />
  );
  return (
    <group ref={root} position={[0, -0.2, 0]}>
      {/* Body silhouette (stylised, non-anatomical shell) */}
      <mesh position={[0, 1.95, 0]}>
        <sphereGeometry args={[0.42, 24, 24]} />
        {shellMat}
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <capsuleGeometry args={[0.62, 1.5, 8, 20]} />
        {shellMat}
      </mesh>
      {[-1, 1].map((s) => (
        <React.Fragment key={s}>
          <mesh position={[s * 0.95, 0.95, 0]} rotation={[0, 0, s * 0.1]}>
            <capsuleGeometry args={[0.16, 1.4, 6, 12]} />
            {shellMat}
          </mesh>
          <mesh position={[s * 0.3, -1.15, 0]}>
            <capsuleGeometry args={[0.22, 1.7, 6, 12]} />
            {shellMat}
          </mesh>
        </React.Fragment>
      ))}

      {/* Organs — simplified & illustrative */}
      <Organ id="neurology" active={active} color="#a78bfa" position={[0, 2.03, 0]}>
        <mesh>
          <sphereGeometry args={[0.3, 20, 20]} />
        </mesh>
      </Organ>
      <Organ id="pulmonology" active={active} color="#38bdf8" position={[-0.32, 1.25, 0]}>
        <mesh scale={[0.6, 1.1, 0.6]}>
          <sphereGeometry args={[0.38, 20, 20]} />
        </mesh>
      </Organ>
      <Organ id="pulmonology" active={active} color="#38bdf8" position={[0.32, 1.25, 0]}>
        <mesh scale={[0.6, 1.1, 0.6]}>
          <sphereGeometry args={[0.38, 20, 20]} />
        </mesh>
      </Organ>
      <Organ id="cardiology" active={active} color="#f43f5e" position={[0.12, 1.12, 0.1]}>
        <mesh>
          <icosahedronGeometry args={[0.2, 2]} />
        </mesh>
      </Organ>
      <Organ id="general" active={active} color="#f59e0b" position={[0, 0.35, 0.05]}>
        <mesh scale={[1.1, 0.8, 0.7]}>
          <sphereGeometry args={[0.4, 20, 20]} />
        </mesh>
      </Organ>
    </group>
  );
}

/** Stylised, simplified anatomy for education/illustration only — not a medical diagram. */
export default function AnatomyScene({ active, running }: { active: SpecialtyId; running: boolean }) {
  return (
    <Canvas
      frameloop={running ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.9, 9.2], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 5, 5]} intensity={1.5} />
      <pointLight position={[-3, 1, 3]} intensity={6} color="#8BE9E3" distance={10} />
      <Body active={active} />
    </Canvas>
  );
}
