import React, { Component, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass, Move3d, Sparkles } from 'lucide-react';
import { HERO_FALLBACK_IMAGE } from '../three/CommunityHallScene';

const SPLINE_SCENE_URL = 'https://prod.spline.design/aVlyvDk9mduKL6rk/scene.splinecode';
const SPLINE_VIEWER_SCRIPT = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js';
export const WELCOME_SESSION_KEY = 'sabha_welcome_entered';

const ease = [0.22, 1, 0.36, 1] as const;

const supportsWebGL = (): boolean => {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
};

class SplineErrorBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <img
          src={HERO_FALLBACK_IMAGE}
          alt="Sabhā Halls architectural venue showcase"
          className="h-full w-full object-cover"
        />
      );
    }
    return this.props.children;
  }
}

export const WelcomePage: React.FC = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [webgl] = useState(supportsWebGL);
  const [viewerReady, setViewerReady] = useState(
    () => typeof window !== 'undefined' && !!window.customElements?.get('spline-viewer'),
  );
  const [sceneReady, setSceneReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [immersiveMode, setImmersiveMode] = useState(false);
  const viewerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!webgl || reduceMotion || failed) return;
    if (window.customElements?.get('spline-viewer')) {
      setViewerReady(true);
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SPLINE_VIEWER_SCRIPT}"]`);
    if (existing) {
      const onLoad = () => setViewerReady(true);
      const onError = () => setFailed(true);
      existing.addEventListener('load', onLoad);
      existing.addEventListener('error', onError);
      return () => {
        existing.removeEventListener('load', onLoad);
        existing.removeEventListener('error', onError);
      };
    }

    const script = document.createElement('script');
    script.type = 'module';
    script.src = SPLINE_VIEWER_SCRIPT;
    script.async = true;
    script.onload = () => setViewerReady(true);
    script.onerror = () => setFailed(true);
    document.head.appendChild(script);
  }, [webgl, reduceMotion, failed]);

  useEffect(() => {
    const el = viewerRef.current;
    if (!el || !viewerReady) return;
    const handleComplete = () => setSceneReady(true);
    const handleError = () => setFailed(true);
    el.addEventListener('load-complete', handleComplete);
    el.addEventListener('load', handleComplete);
    el.addEventListener('error', handleError);
    return () => {
      el.removeEventListener('load-complete', handleComplete);
      el.removeEventListener('load', handleComplete);
      el.removeEventListener('error', handleError);
    };
  }, [viewerReady]);

  const handleEnterSite = () => {
    try {
      sessionStorage.setItem(WELCOME_SESSION_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
    navigate('/');
  };

  const handleExploreExperience = () => {
    setImmersiveMode((prev) => !prev);
    stageRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  };

  const useFallback = !webgl || reduceMotion || failed;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F5F2EB] text-ink">
      {/* Subtle architectural top bar */}
      <header className="relative z-20 border-b border-line/70 bg-[#F5F2EB]/90 backdrop-blur-sm">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-xs font-serif font-semibold text-gold">
              S
            </span>
            <span className="font-serif text-lg tracking-tight text-ink">Sabhā Halls</span>
            <span className="hidden text-xs uppercase tracking-[0.18em] text-stone sm:inline">
              · Bengaluru
            </span>
          </div>

          <button
            type="button"
            onClick={handleEnterSite}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest transition-colors hover:text-ink"
          >
            Go to Homepage <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main className="container-page py-8 md:py-12 lg:py-16">
        <div
          className={`grid items-center gap-10 lg:gap-12 ${
            immersiveMode ? 'lg:grid-cols-12' : 'lg:grid-cols-12'
          }`}
        >
          {/* Editorial Welcome Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className={immersiveMode ? 'lg:col-span-4' : 'lg:col-span-5'}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-paper/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Sabhā Halls — Bengaluru
            </span>

            <h1 className="mt-6 font-serif text-4xl leading-[1.06] tracking-tight text-ink sm:text-5xl xl:text-[3.75rem]">
              Welcome to <em className="font-medium text-forest">Sabhā Halls</em>
            </h1>

            <p className="mt-4 font-serif text-xl text-forest sm:text-2xl">
              Where Every Celebration Finds Its Perfect Space.
            </p>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-stone sm:text-lg">
              Discover beautiful community halls and event venues across Bengaluru. Find the right space for your special occasions, explore venues and book with confidence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleEnterSite}
                className="btn btn-primary px-6 py-3 text-sm sm:text-base"
              >
                Enter Sabha Halls <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleExploreExperience}
                className="btn btn-outline px-5 py-3 text-sm sm:text-base"
              >
                <Compass className="h-4 w-4 text-forest" />
                {immersiveMode ? 'Standard View' : 'Explore the Experience'}
              </button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6 text-xs sm:text-sm">
              <div>
                <p className="font-serif text-xl text-ink">20</p>
                <p className="text-stone">Curated venues</p>
              </div>
              <div>
                <p className="font-serif text-xl text-ink">3D</p>
                <p className="text-stone">Architectural tour</p>
              </div>
              <div>
                <p className="font-serif text-xl text-ink">Bengaluru</p>
                <p className="text-stone">Verified listings</p>
              </div>
            </div>
          </motion.div>

          {/* Interactive Spline 3D Pavilion Showcase */}
          <motion.div
            ref={stageRef}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className={`relative ${immersiveMode ? 'lg:col-span-8' : 'lg:col-span-7'}`}
          >
            <div
              className={`relative overflow-hidden rounded-3xl border border-line bg-[#F5F2EB] shadow-[var(--shadow-lift)] transition-all duration-500 ${
                immersiveMode
                  ? 'h-[480px] sm:h-[580px] lg:h-[660px]'
                  : 'h-[400px] sm:h-[500px] lg:h-[580px]'
              }`}
            >
              {useFallback ? (
                <img
                  src={HERO_FALLBACK_IMAGE}
                  alt="Sabhā Halls architectural venue showcase"
                  className="h-full w-full object-cover"
                />
              ) : (
                <SplineErrorBoundary>
                  {!sceneReady && (
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#F5F2EB]">
                      <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold/40 border-t-forest" />
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone">
                        Loading 3D Pavilion…
                      </p>
                    </div>
                  )}
                  {viewerReady &&
                    React.createElement('spline-viewer', {
                      ref: viewerRef,
                      url: SPLINE_SCENE_URL,
                      'loading-anim-type': 'none',
                      'events-target': 'local',
                      'aria-label': 'Interactive 3D architectural model of the Sabhā Halls pavilion',
                      className: 'relative z-10 block h-full w-full',
                    })}
                </SplineErrorBoundary>
              )}

              {/* Subtle floating interaction badge */}
              <div className="pointer-events-none absolute bottom-4 left-4 z-20 flex items-center gap-3 rounded-2xl border border-line bg-paper/95 py-2.5 pl-3 pr-4 shadow-[var(--shadow-soft)] backdrop-blur sm:bottom-6 sm:left-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-gold">
                  <Move3d className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink sm:text-sm">Interactive 3D Pavilion</p>
                  <p className="text-[11px] text-stone">Drag to orbit · Crafted for Sabhā Halls</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default WelcomePage;
