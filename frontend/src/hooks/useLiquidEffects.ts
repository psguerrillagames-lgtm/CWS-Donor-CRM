import { useEffect } from 'react';

/**
 * Attaches Liquid Glass micro-interactions (liquid cursor hover state,
 * magnetic button pull, and 3D tilt cards) to elements matching
 * [data-liquid-cursor], [data-magnetic], and [data-tilt] within the current view.
 */
export function useLiquidEffects(dependencyKey?: string) {
  useEffect(() => {
    const ring = document.getElementById('cursor-ring');
    const cleanups: Array<() => void> = [];

    document.querySelectorAll<HTMLElement>('[data-liquid-cursor]').forEach((el) => {
      const onEnter = () => ring?.classList.add('liquid-active');
      const onLeave = () => ring?.classList.remove('liquid-active');
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    });

    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const dx = Math.max(-5, Math.min(5, ((e.clientX - r.left) / r.width - 0.5) * 10));
        const dy = Math.max(-5, Math.min(5, ((e.clientY - r.top) / r.height - 0.5) * 10));
        el.style.transform = `translate(${dx}px, ${dy}px)`;
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      };
      const onLeave = () => {
        el.style.transform = '';
      };
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      });
    });

    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
      const onMove = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const rx = (-((e.clientY - r.top) / r.height - 0.5) * 8).toFixed(2);
        const ry = (((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
      };
      const onLeave = () => {
        card.style.transform = '';
      };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => {
      ring?.classList.remove('liquid-active');
      cleanups.forEach((fn) => fn());
    };
  }, [dependencyKey]);
}
