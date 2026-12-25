import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { isWebGLAvailable } from './config/morphSettings';
import type { MorphScene } from './MorphScene';
import { StaticBrainFallback } from './StaticBrainFallback';

export interface LatentSpaceProps {
  className?: string;
}

/**
 * Stage A — Particle Morphing Sculpture (Anatomical Brain ↔ YR. Monogram).
 * Seamless transparent canvas with zero borders, captions, labels, or popups.
 */
export function LatentSpace({ className = '' }: LatentSpaceProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<MorphScene | null>(null);
  const [useFallback, setUseFallback] = useState<boolean>(() => !isWebGLAvailable());
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  const handleTogglePause = useCallback(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    setPaused(scene.togglePause());
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || useFallback) return;

    let cancelled = false;

    import('./MorphScene')
      .then(({ MorphScene: SceneClass }) => {
        if (cancelled || !hostRef.current) return;
        try {
          sceneRef.current = new SceneClass(hostRef.current, {
            onReady: () => {
              if (!cancelled) setReady(true);
            },
            onShapeChange: () => {
              // No visible UI label chrome per Stage A direction
            },
            onError: () => {
              if (!cancelled) setUseFallback(true);
            },
          });
        } catch {
          if (!cancelled) setUseFallback(true);
        }
      })
      .catch(() => {
        if (!cancelled) setUseFallback(true);
      });

    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [useFallback]);

  return (
    <div
      className={`relative w-full ${className}`}
      aria-label="3D particle morphing sculpture transitioning between a human brain and the YR monogram"
    >
      <div
        ref={hostRef}
        id="latent-space-root"
        data-stage="02.2-stage-a"
        className="relative h-[320px] w-full touch-pan-y select-none sm:h-[400px] lg:h-[560px] xl:h-[620px]"
      >
        {useFallback && <StaticBrainFallback />}
      </div>

      {/* Discreet accessible pause / resume control only */}
      {ready && !useFallback && (
        <div className="mt-1 flex justify-end">
          <button
            type="button"
            onClick={handleTogglePause}
            aria-label={paused ? 'Resume animation' : 'Pause animation'}
            aria-pressed={paused}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-muted)] opacity-60 transition-[opacity,color] duration-[var(--duration-micro)] hover:text-[var(--color-text)] hover:opacity-100 focus-visible:opacity-100"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
