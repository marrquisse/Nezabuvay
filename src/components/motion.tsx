'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Where each kind of reveal starts and ends, as the element's top edge relative to the viewport height:
   it begins just before the element enters and is complete while it is still low on the screen,
   so nothing is ever half-shown once the reader has reached it. */
const RANGES: Record<string, [number, number]> = {
  rise: [1.02, .82],
  develop: [1.12, .58],
  ink: [1, .62],
};

const clamp = (value: number) => value < 0 ? 0 : value > 1 ? 1 : value;

/*
 * Scroll-linked progress. Writes --p (0…1) straight from the scroll position:
 *  [data-reveal="rise|develop|ink"] — 0 before the element comes into view, 1 once it is in place;
 *  [data-scroll="leave"]            — 0 while the scene fills the screen, 1 when it has been scrolled past;
 *  [data-scroll="through"]          — 0 as the scene enters at the bottom, 1 as it leaves at the top (parallax).
 * One passive scroll listener and one animation frame per scroll; IntersectionObserver only decides which
 * elements are near enough to be worth measuring. No React state is touched while scrolling.
 * Elements already on screen when the page opens are left alone, so nothing flashes on load;
 * with reduced motion the engine does not run and every reveal stays at 1.
 */
export function ScrollProgress() {
  const pathname = usePathname();
  useEffect(() => {
    if (calm()) return;
    const all = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal], [data-scroll]'));
    const active = new Set<HTMLElement>();
    const last = new WeakMap<HTMLElement, number>();
    let height = window.innerHeight;

    const measure = (element: HTMLElement) => {
      const box = element.getBoundingClientRect();
      const scroll = element.dataset.scroll;
      if (scroll === 'leave') return clamp(-box.top / Math.max(box.height, 1));
      if (scroll === 'through') return clamp((height - box.top) / (height + box.height));
      const [from, to] = RANGES[element.dataset.reveal ?? ''] ?? RANGES.rise;
      return clamp((from * height - box.top) / ((from - to) * height));
    };
    const write = (element: HTMLElement, value: number) => {
      const rounded = Math.round(value * 1000) / 1000;
      if (last.get(element) === rounded) return;
      last.set(element, rounded);
      element.style.setProperty('--p', String(rounded));
      element.toggleAttribute('data-done', rounded === 1);
    };

    // reveals already visible at load are finished; everything else starts from where the scroll puts it
    const reveals = all.filter(element => {
      if (element.dataset.scroll) return true;
      const top = element.getBoundingClientRect().top;
      return top > height * .92;
    });
    reveals.forEach(element => write(element, measure(element)));

    let frame = 0;
    const update = () => {
      frame = 0;
      active.forEach(element => write(element, measure(element)));
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    const resize = () => { height = window.innerHeight; schedule(); };

    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      const element = entry.target as HTMLElement;
      // measured at once either way: after a fast jump the scroll frame may already have run without this element,
      // and an element jumped past is settled where the scroll left it
      if (entry.isIntersecting) active.add(element);
      else active.delete(element);
      write(element, measure(element));
    }), { rootMargin: '20% 0px 20% 0px' });
    reveals.forEach(element => observer.observe(element));

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
      all.forEach(element => { element.style.removeProperty('--p'); element.removeAttribute('data-done'); });
    };
  }, [pathname]);
  return null;
}

/*
 * Decorative motion (drifting mist, breathing light) runs only while its scene is on screen and the tab is visible:
 * [data-scene] gets data-live while it intersects the viewport, and CSS pauses everything else.
 */
export function SceneObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const scenes = document.querySelectorAll<HTMLElement>('[data-scene]');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.toggleAttribute('data-live', entry.isIntersecting);
    }), { rootMargin: '80px 0px' });
    scenes.forEach(scene => observer.observe(scene));
    const visibility = () => document.documentElement.toggleAttribute('data-away', document.hidden);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [pathname]);
  return null;
}

/*
 * The light that follows the pointer over controls: one passive listener for the whole document writes the pointer
 * position into --mx / --my on the [data-light] control under it. Nothing runs on touch screens or with reduced motion.
 */
export function ButtonLight() {
  useEffect(() => {
    if (calm() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;
    const paint = () => {
      frame = 0;
      const control = last?.target instanceof Element ? last.target.closest<HTMLElement>('[data-light]') : null;
      if (!control || !last) return;
      const box = control.getBoundingClientRect();
      control.style.setProperty('--mx', (last.clientX - box.left).toFixed(1) + 'px');
      control.style.setProperty('--my', (last.clientY - box.top).toFixed(1) + 'px');
    };
    const move = (event: PointerEvent) => { last = event; frame ||= requestAnimationFrame(paint); };
    document.addEventListener('pointermove', move, { passive: true });
    return () => {
      document.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}

function subscribeScroll(callback: () => void) {
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
}

export function useScrolled(offset = 8) {
  return useSyncExternalStore(subscribeScroll, () => window.scrollY > offset, () => false);
}
