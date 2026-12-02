import React, { useEffect, useRef, useState } from 'react';

/**
 * CinematicBackground Component
 *
 * Full-screen cinematic animated 3D background for StageLink.
 * Features:
 * - Genuine looping video background (WebM + MP4).
 * - Fixed positioning covering 100vw x 100vh with object-fit: cover.
 * - Hardware-accelerated 3D volumetric light beams (StageLink warm amber key light + cool rim light).
 * - Multi-depth floating particles & bokeh field via HTML5 Canvas.
 * - Soft cinematic vignette overlay that preserves text contrast while allowing motion & depth to shine through.
 * - Strict pointer-events: none and proper z-index management.
 */
const CinematicBackground = ({
  videoWebm = '/videos/cinematic-bg.webm',
  videoMp4 = '/videos/cinematic-bg.mp4',
  posterImage = '/images/cinematic-poster.jpg',
  enableParticles = true,
}) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // 1. Accessibility: Detect prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPref = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches && videoRef.current) {
        videoRef.current.pause();
      }
    };

    updateMotionPref();
    mediaQuery.addEventListener('change', updateMotionPref);
    return () => mediaQuery.removeEventListener('change', updateMotionPref);
  }, []);

  // 2. Video Playback & Lifecycle
  useEffect(() => {
    if (prefersReducedMotion || !videoAvailable) return;

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.muted = true;
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setVideoLoaded(true))
          .catch(() => {
            // If browser autoplay policies require interaction, fall back gracefully
            setVideoLoaded(false);
          });
      }
    }
  }, [prefersReducedMotion, videoAvailable]);

  // 3. Tab Visibility (Pause execution when document is hidden to save battery & CPU)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
      } else {
        if (videoRef.current && !prefersReducedMotion && videoAvailable) {
          videoRef.current.play().catch(() => {});
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [prefersReducedMotion, videoAvailable]);

  // 4. Multi-Depth Floating Cinematic Particles Canvas
  useEffect(() => {
    if (prefersReducedMotion || !enableParticles) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle count: 36 on desktop, 18 on mobile
    const isMobile = width < 768;
    const count = isMobile ? 18 : 36;

    const particles = [];
    for (let i = 0; i < count; i++) {
      const depth = Math.random(); // 0: far, 1: near
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: depth < 0.65 ? 1.5 + depth * 2.5 : 4 + Math.random() * 6,
        speedY: 0.18 + (1 - depth) * 0.28,
        speedX: (Math.random() - 0.5) * 0.22,
        baseAlpha: depth < 0.65 ? 0.25 + depth * 0.35 : 0.15,
        phase: Math.random() * Math.PI * 2,
        isWarm: Math.random() > 0.4,
      });
    }

    let lastTime = performance.now();

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speedY * 60 * dt;
        p.x += Math.sin(now * 0.0008 + p.phase) * (p.speedX * 45 * dt);

        // Wrap around viewport edges
        if (p.y < -20) {
          p.y = height + 15;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 15;
        if (p.x > width + 20) p.x = -15;

        const alphaPulse = p.baseAlpha * (0.85 + 0.15 * Math.sin(now * 0.002 + p.phase));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isWarm
          ? `rgba(163, 230, 53, ${alphaPulse.toFixed(3)})`
          : `rgba(200, 225, 255, ${alphaPulse.toFixed(3)})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 150);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion, enableParticles]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen z-0 pointer-events-none overflow-hidden select-none bg-[#070A0E]"
      style={{ contain: 'strict' }}
    >
      {/* 1. Base Static Cinematic Poster Fallback */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-700"
        style={{
          backgroundImage: `url(${posterImage})`,
          opacity: videoLoaded && !prefersReducedMotion ? 0.25 : 1,
        }}
      />

      {/* 2. Genuine Looping Video Layer */}
      {!prefersReducedMotion && videoAvailable && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={posterImage}
          onLoadedData={() => setVideoLoaded(true)}
          onCanPlayThrough={() => setVideoLoaded(true)}
          onError={() => {
            setVideoAvailable(false);
            setVideoLoaded(false);
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            videoLoaded ? 'opacity-85' : 'opacity-0'
          }`}
        >
          <source src={videoWebm} type="video/webm" />
          <source src={videoMp4} type="video/mp4" />
        </video>
      )}

      {/* 3. Volumetric 3D Studio Lighting Layer (CSS GPU Accelerated) */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Keylight: Warm StageLink Amber Spotlight (Top Right) */}
          <div
            className="absolute -top-24 right-[-5%] w-[900px] h-[900px] rounded-full blur-[110px] pointer-events-none animate-cinematic-keylight"
            style={{
              background:
                'radial-gradient(circle at 40% 40%, rgba(163, 230, 53, 0.32) 0%, rgba(132, 204, 22, 0.12) 50%, transparent 75%)',
            }}
          />

          {/* Rimlight: Cool Cinematic Slate/Blue Ambient Fill (Bottom Left) */}
          <div
            className="absolute -bottom-28 left-[-10%] w-[750px] h-[750px] rounded-full blur-[100px] pointer-events-none animate-cinematic-rimlight"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(30, 64, 140, 0.24) 0%, rgba(15, 23, 42, 0.10) 55%, transparent 75%)',
            }}
          />

          {/* Ambient Center Subtle Warmth */}
          <div
            className="absolute top-1/3 left-1/4 w-[550px] h-[550px] rounded-full blur-[130px] pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(163, 230, 53, 0.10) 0%, transparent 70%)',
            }}
          />
        </div>
      )}

      {/* 4. Multi-Depth Floating Particles Canvas */}
      {!prefersReducedMotion && enableParticles && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
        />
      )}

      {/* 5. Soft Cinematic Film Vignette (Balanced for contrast without blacking out) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(11, 12, 14, 0.10) 0%, rgba(11, 12, 14, 0.45) 70%, rgba(11, 12, 14, 0.80) 100%)',
        }}
      />

      {/* 6. Subtle Edge Fade Gradients */}
      <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#070A0E]/70 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#070A0E]/90 to-transparent pointer-events-none" />
    </div>
  );
};

export default React.memo(CinematicBackground);
