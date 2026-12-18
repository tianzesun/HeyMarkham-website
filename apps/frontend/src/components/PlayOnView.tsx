'use client';

import { useEffect } from 'react';

// Plays a page's one authored moment ([data-moment]) once, when it is mostly in view. The element's
// resting state is its final state, so nothing is hidden if scripts fail or motion is reduced.
export const PlayOnView = () => {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-moment]:not(.is-played)');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-played');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.6 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
};
