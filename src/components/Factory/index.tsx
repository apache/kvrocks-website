import React, {useEffect, useRef, useState} from 'react';
import FactoryFloor from './FactoryFloor';
import styles from './styles.module.css';

const artwork = require('@site/static/img/hero.png').default;

export default function Factory(): JSX.Element {
  // Serve the original artwork until hydration, and keep it for reduced motion.
  const [mode, setMode] = useState<'poster' | 'playing' | 'paused'>('poster');
  const scene = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMode(preference.matches ? 'poster' : 'playing');
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const svg = scene.current;
    if (!svg) return;
    if (mode === 'paused') {
      svg.pauseAnimations();
      return;
    }

    const observer = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations(),
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, [mode]);

  const playing = mode === 'playing';
  return (
    <div className={styles.factory}>
      {mode === 'poster' ? (
        <img src={artwork} width={1157} height={860} alt="" />
      ) : (
        <svg ref={scene} viewBox="0 0 1157 860" aria-hidden="true">
          <FactoryFloor artwork={artwork} />
        </svg>
      )}
      <button
        className={styles.control}
        type="button"
        aria-label={playing ? 'Pause factory animation' : 'Play factory animation'}
        onClick={() => setMode(playing ? 'paused' : 'playing')}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M5 4H10V20H5ZM14 4H19V20H14Z' : 'M6 3 21 12 6 21Z'} />
        </svg>
      </button>
    </div>
  );
}
