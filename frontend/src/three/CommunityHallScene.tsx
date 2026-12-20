import React, { Component, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const SPLINE_SCENE_URL = 'https://prod.spline.design/aVlyvDk9mduKL6rk/scene.splinecode';
const SPLINE_VIEWER_SCRIPT = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js';

export const HERO_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80';

/** Elegant photographic fallback for devices without WebGL (or if rendering fails). */
const ImageFallback: React.FC = () => (
  <img src={HERO_FALLBACK_IMAGE} alt="A bright, elegantly set community hall interior" className="h-full w-full object-cover" />
);

/** If anything inside the 3D canvas throws, show the photo instead of a blank box. */
class SceneErrorBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <ImageFallback /> : this.props.children;
  }
}

const supportsWebGL = () => {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
};

/**
 * CommunityHallScene
 * Renders the interactive Sabhā Halls Spline 3D pavilion with:
 *  - Lazy script loading only when scrolled into view and WebGL is available.
 *  - Automatic fallback to HERO_FALLBACK_IMAGE if WebGL is unavailable, reduced motion is preferred, or loading fails.
 */
export const CommunityHallScene: React.FC = () => {
  const [webgl] = useState(supportsWebGL);
  const [inView, setInView] = useState(false);
  const [viewerReady, setViewerReady] = useState(() =>
    typeof window !== 'undefined' && !!window.customElements?.get('spline-viewer'),
  );
  const [sceneLoaded, setSceneLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!wrapper.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.05 },
    );
    io.observe(wrapper.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!webgl || reduceMotion || !inView || failed) return;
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
  }, [webgl, reduceMotion, inView, failed]);

  useEffect(() => {
    const el = viewerRef.current;
    if (!el || !viewerReady) return;
    const handleLoad = () => setSceneLoaded(true);
    const handleError = () => setFailed(true);
    el.addEventListener('load', handleLoad);
    el.addEventListener('error', handleError);
    return () => {
      el.removeEventListener('load', handleLoad);
      el.removeEventListener('error', handleError);
    };
  }, [viewerReady]);

  const showFallbackOnly = !webgl || reduceMotion || failed;

  return (
    <div ref={wrapper} className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#EAE5D9] via-[#F1EDE3] to-[#E3DFD2]">
      {!sceneLoaded && <ImageFallback />}
      {!showFallbackOnly && viewerReady && (
        <SceneErrorBoundary>
          {React.createElement('spline-viewer', {
            ref: viewerRef,
            url: SPLINE_SCENE_URL,
            'loading-anim-type': 'none',
            'events-target': 'local',
            'aria-label': 'Interactive 3D architectural model of the Sabhā Halls pavilion',
            className: `absolute inset-0 block h-full w-full transition-opacity duration-700 ${sceneLoaded ? 'opacity-100' : 'opacity-0'}`,
          })}
        </SceneErrorBoundary>
      )}
    </div>
  );
};

export default CommunityHallScene;
