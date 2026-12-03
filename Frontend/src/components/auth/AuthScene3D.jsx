import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Instanced floating lime particles for 60fps auth background.
 */
const AuthParticles = ({ count = 65 }) => {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const items = [];
    for (let i = 0; i < count; i++) {
      items.push({
        x: (Math.random() - 0.5) * 14,
        y: (Math.random() - 0.5) * 10,
        z: (Math.random() - 0.5) * 6 - 1.5,
        speed: 0.12 + Math.random() * 0.25,
        scale: 0.018 + Math.random() * 0.04,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return items;
  }, [count]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = clock.getElapsedTime();

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const yPos = ((t * p.speed + p.phase) % 10) - 5;
      dummy.position.set(
        p.x + Math.sin(t * 0.35 + p.phase) * 0.3,
        yPos,
        p.z
      );
      const pulse = 0.75 + 0.25 * Math.sin(t * 1.4 + p.phase);
      dummy.scale.setScalar(p.scale * pulse);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#A3E635" transparent opacity={0.5} />
    </instancedMesh>
  );
};

/**
 * Slowly rotating abstract lime rings & stage spotlight beams with mouse parallax.
 */
const AuthStageRig = ({ isMobile }) => {
  const groupRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);

  useFrame(({ clock, pointer, camera }) => {
    const t = clock.getElapsedTime();
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.4, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.25, 0.04);
    camera.lookAt(0, 0, -1.5);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.25 + t * 0.08,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.18,
        0.04
      );
    }
    if (outerRingRef.current) outerRingRef.current.rotation.z = t * 0.14;
    if (innerRingRef.current) innerRingRef.current.rotation.y = -t * 0.2;
  });

  return (
    <>
      <group ref={groupRef} position={[0, 0, -2.2]}>
        <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.45}>
          <mesh ref={outerRingRef}>
            <torusGeometry args={[2.5, 0.025, 16, 80]} />
            <meshStandardMaterial
              color="#A3E635"
              emissive="#A3E635"
              emissiveIntensity={0.7}
              transparent
              opacity={0.42}
            />
          </mesh>
          <mesh ref={innerRingRef} rotation={[Math.PI / 3.5, 0.3, 0]}>
            <torusGeometry args={[1.85, 0.018, 12, 64]} />
            <meshStandardMaterial
              color="#BEF264"
              emissive="#84CC16"
              emissiveIntensity={0.5}
              transparent
              opacity={0.32}
            />
          </mesh>
        </Float>
      </group>

      {!isMobile && (
        <>
          <mesh position={[-3.2, 3.2, -3.5]} rotation={[0, 0, -0.4]}>
            <coneGeometry args={[2.2, 8.5, 24, 1, true]} />
            <meshBasicMaterial
              color="#A3E635"
              transparent
              opacity={0.04}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh position={[3.2, 3.2, -3.5]} rotation={[0, 0, 0.4]}>
            <coneGeometry args={[2.2, 8.5, 24, 1, true]} />
            <meshBasicMaterial
              color="#38BDF8"
              transparent
              opacity={0.03}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </>
      )}
    </>
  );
};

/**
 * AuthScene3D — Lazy-loaded 3D background canvas behind the Register card.
 */
const AuthScene3D = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPrefersReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener('change', updateMotion);

    const updateSize = () => setIsMobile(window.innerWidth < 768);
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });

    const onVisibility = () => setIsVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mq.removeEventListener('change', updateMotion);
      window.removeEventListener('resize', updateSize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    >
      <Suspense fallback={null}>
        <Canvas
          dpr={[1, 2]}
          frameloop={isVisible ? 'always' : 'never'}
          camera={{ position: [0, 0, 5.8], fov: 46 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          style={{ pointerEvents: 'none' }}
        >
          <ambientLight intensity={0.35} />
          <pointLight position={[3, 4, 4]} intensity={1.6} color="#A3E635" />
          <pointLight position={[-4, -2, 2]} intensity={0.8} color="#38BDF8" />
          <AuthStageRig isMobile={isMobile} />
          <AuthParticles count={isMobile ? 22 : 64} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default React.memo(AuthScene3D);
