import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Instanced stage dust / bokeh particles for 60fps performance.
 */
const StageParticles = ({ count = 80 }) => {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const items = [];
    for (let i = 0; i < count; i++) {
      items.push({
        x: (Math.random() - 0.5) * 16,
        y: (Math.random() - 0.5) * 10,
        z: (Math.random() - 0.5) * 8 - 1,
        speed: 0.15 + Math.random() * 0.35,
        scale: 0.02 + Math.random() * 0.045,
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
      const yOffset = ((t * p.speed + p.phase) % 10) - 5;
      dummy.position.set(
        p.x + Math.sin(t * 0.4 + p.phase) * 0.35,
        yOffset,
        p.z
      );
      const pulse = 0.75 + 0.25 * Math.sin(t * 1.5 + p.phase);
      dummy.scale.setScalar(p.scale * pulse);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#A3E635" transparent opacity={0.55} />
    </instancedMesh>
  );
};

/**
 * Rotating lime-green stage-lens sculpture + volumetric spotlight cones.
 */
const StageSculpture = ({ isMobile }) => {
  const groupRef = useRef(null);
  const ringRef = useRef(null);
  const coreRef = useRef(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      const targetX = pointer.x * 0.35;
      const targetY = pointer.y * 0.25;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX + t * 0.12,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -targetY * 0.5 + Math.sin(t * 0.3) * 0.08,
        0.05
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.22;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.3;
      coreRef.current.rotation.z = t * 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[isMobile ? 0 : 2.3, 0.1, -1.5]}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.6}>
        {/* Outer Cinema Lens Ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[1.65, 0.035, 16, 72]} />
          <meshStandardMaterial
            color="#A3E635"
            emissive="#A3E635"
            emissiveIntensity={0.85}
            roughness={0.25}
            metalness={0.8}
          />
        </mesh>

        {/* Secondary Aperture Ring */}
        <mesh rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[1.25, 0.02, 14, 60]} />
          <meshStandardMaterial
            color="#BEF264"
            emissive="#84CC16"
            emissiveIntensity={0.6}
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Inner Geometric Stage Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshStandardMaterial
            color="#A3E635"
            emissive="#84CC16"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>
      </Float>
    </group>
  );
};

/**
 * Volumetric stage spotlight beams & scroll-linked camera rig.
 */
const CameraAndBeams = ({ isMobile }) => {
  const beamLeftRef = useRef(null);
  const beamRightRef = useRef(null);

  useFrame(({ camera, clock, pointer }) => {
    const t = clock.getElapsedTime();
    const scrollProgress = Math.min(window.scrollY / 900, 1);

    const targetCamX = pointer.x * 0.45;
    const targetCamY = pointer.y * 0.28 - scrollProgress * 0.8;
    const targetCamZ = 6.2 - scrollProgress * 1.1;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.04);
    camera.lookAt(0, -scrollProgress * 0.35, -1);

    if (beamLeftRef.current) {
      beamLeftRef.current.rotation.z = -0.35 + Math.sin(t * 0.45) * 0.08;
    }
    if (beamRightRef.current) {
      beamRightRef.current.rotation.z = 0.38 + Math.cos(t * 0.4) * 0.08;
    }
  });

  if (isMobile) return null;

  return (
    <>
      <mesh ref={beamLeftRef} position={[-3.8, 3.2, -3.5]} rotation={[0, 0, -0.35]}>
        <coneGeometry args={[2.2, 8.5, 24, 1, true]} />
        <meshBasicMaterial
          color="#A3E635"
          transparent
          opacity={0.045}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={beamRightRef} position={[3.6, 3.5, -3.2]} rotation={[0, 0, 0.38]}>
        <coneGeometry args={[2.5, 9, 24, 1, true]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.035}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
};

const Scene3DContent = ({ isMobile }) => (
  <>
    <ambientLight intensity={0.4} />
    <pointLight position={[4, 4, 4]} intensity={1.8} color="#A3E635" />
    <pointLight position={[-4, -2, 2]} intensity={0.9} color="#38BDF8" />
    <CameraAndBeams isMobile={isMobile} />
    <StageSculpture isMobile={isMobile} />
    <StageParticles count={isMobile ? 28 : 85} />
    {!isMobile && (
      <Sparkles
        count={40}
        scale={[12, 7, 6]}
        size={1.8}
        speed={0.35}
        opacity={0.45}
        color="#A3E635"
      />
    )}
  </>
);

/**
 * Scene3D — Lazy-loaded, 60fps-optimized Three.js / R3F background canvas.
 */
const Scene3D = ({ className = '' }) => {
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

    const handleVisibility = () => setIsVisible(!document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      mq.removeEventListener('change', updateMotion);
      window.removeEventListener('resize', updateSize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <Suspense fallback={null}>
        <Canvas
          dpr={[1, 2]}
          frameloop={isVisible ? 'always' : 'never'}
          camera={{ position: [0, 0, 6.2], fov: 48 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          style={{ pointerEvents: 'none' }}
        >
          <Scene3DContent isMobile={isMobile} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default React.memo(Scene3D);
