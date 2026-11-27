import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll-driven effects shared across the page:
//   [data-reveal]  fades / slides in when it enters the viewport
//   [data-pen]     an SVG path drawn like a red-pen stroke
//                  (inside [data-pen-now="delay"] it plays on load instead of on scroll)
export function initScrollEffects(root) {
    if (prefersReducedMotion()) return () => {};

    const ctx = gsap.context(() => {
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
            gsap.from(el, {
                y: 40,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 88%' },
            });
        });

        gsap.utils.toArray('[data-pen]').forEach((path) => {
            const len = path.getTotalLength();
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
            const now = path.closest('[data-pen-now]');
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: Number(path.dataset.pen) || 0.9,
                ease: 'power2.inOut',
                ...(now
                    ? { delay: Number(now.dataset.penNow) || 0 }
                    : { scrollTrigger: { trigger: path.closest('[data-pen-trigger]') || path, start: 'top 85%' } }),
            });
        });
    }, root);

    return () => ctx.revert();
}

export { gsap, ScrollTrigger };
