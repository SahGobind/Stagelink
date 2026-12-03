import React, { useEffect, useRef, useState } from 'react';

/**
 * HeroVideoBackground — Cinematic catwalk video background for the StageLink Hero section.
 *
 * Layer order (bottom to top):
 * 1. Poster image (/videos/catwalk-poster.jpg) + Lazy-loaded <video> (catwalk.webm / catwalk.mp4)
 * 2. Dark gradient overlay (rgba(5,10,14,0.75) left -> 0.45 right) for WCAG AA readability
 * 3. Subtle lime-green (#a3e635) brand tint & vignette
 * 4. Soft bottom fade blending smoothly into the next section
 *
 * Existing <Scene3D /> (z-[2]) and Hero content (z-10) sit above this layer.
 */
const HeroVideoBackground = ({ containerRef }) => {
  const videoRef = useRef(null);
  const parallaxRef = useRef(null);
  const [mountVideo, setMountVideo] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [allowVideo, setAllowVideo] = useState(false);

  // 1. Check device capabilities, data-saver, mobile, and prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const checkEligibility = () => {
      const isReduced = mq.matches;
      const isMobile = window.innerWidth < 768;
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      const isSaveData = Boolean(conn && conn.saveData);
      const isLowEnd = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

      setAllowVideo(!isReduced && !isMobile && !isSaveData && !isLowEnd);
    };

    checkEligibility();
    mq.addEventListener('change', checkEligibility);
    window.addEventListener('resize', checkEligibility, { passive: true });
    return () => {
      mq.removeEventListener('change', checkEligibility);
      window.removeEventListener('resize', checkEligibility);
    };
  }, []);

  // 2. Lazy-load video after first paint
  useEffect(() => {
    if (!allowVideo) {
      setMountVideo(false);
      return;
    }
    const raf = requestAnimationFrame(() => {
      setMountVideo(true);
    });
    return () => cancelAnimationFrame(raf);
  }, [allowVideo]);

  // 3. Pause when Hero is out of view (IntersectionObserver) or tab is hidden
  useEffect(() => {
    if (!mountVideo || !allowVideo) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    let isInView = true;

    const syncPlayback = () => {
      if (!videoRef.current) return;
      if (document.hidden || !isInView) {
        if (!videoRef.current.paused) videoRef.current.pause();
      } else {
        videoRef.current.muted = true;
        videoRef.current.play().catch(() => {});
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.05 }
    );

    const target = containerRef?.current || videoEl;
    observer.observe(target);
    document.addEventListener('visibilitychange', syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [mountVideo, allowVideo, containerRef]);

  // 4. Subtle mouse parallax on video layer
  useEffect(() => {
    if (!allowVideo) return;

    let rafId;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = -nx * 14;
      targetY = -ny * 10;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [allowVideo]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#050A0E]"
    >
      {/* Layer 1: Poster + Catwalk Video with slow zoom & mouse parallax */}
      <div ref={parallaxRef} className="absolute -inset-4 will-change-transform">
        <img
          src="/videos/catwalk-poster.jpg"
          alt=""
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            allowVideo ? 'hero-catwalk-zoom' : ''
          } ${videoLoaded && allowVideo ? 'opacity-0' : 'opacity-65'}`}
        />

        {mountVideo && allowVideo && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/videos/catwalk-poster.jpg"
            onLoadedData={() => setVideoLoaded(true)}
            onCanPlayThrough={() => setVideoLoaded(true)}
            className={`absolute inset-0 w-full h-full object-cover hero-catwalk-zoom transition-opacity duration-1000 ${
              videoLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source src="/videos/catwalk.webm" type="video/webm" />
            <source src="/videos/catwalk.mp4" type="video/mp4" />
          </video>
        )}
      </div>

      {/* Layer 2: Dark Gradient Overlay (rgba(5,10,14,0.75) left -> 0.45 right) */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(90deg, rgba(5, 10, 14, 0.78) 0%, rgba(5, 10, 14, 0.62) 48%, rgba(5, 10, 14, 0.45) 100%)',
        }}
      />

      {/* Layer 3: Subtle Lime-Green (#a3e635) Brand Tint & Vignette */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at 72% 42%, rgba(163, 230, 53, 0.12) 0%, rgba(5, 10, 14, 0.25) 55%, rgba(5, 10, 14, 0.72) 100%)',
        }}
      />

      {/* Layer 4: Soft Bottom Fade into Next Section */}
      <div className="absolute bottom-0 inset-x-0 h-28 z-[1] bg-gradient-to-t from-[#0B1016] via-[#0B1016]/55 to-transparent" />
    </div>
  );
};

export default React.memo(HeroVideoBackground);
