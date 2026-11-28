import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      document
        .querySelectorAll('.reveal, .reveal-stagger')
        .forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const revealVisibleInViewport = (els) => {
      const vh = window.innerHeight || 800;
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -10px 0px',
      }
    );

    const observeAll = () => {
      const targets = Array.from(
        document.querySelectorAll('.reveal:not(.is-visible), .reveal-stagger:not(.is-visible)')
      );
      revealVisibleInViewport(targets);
      targets.forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          observer.observe(el);
        }
      });
    };

    observeAll();

    // Re-scan if React Fast Refresh / dynamic content mounts new .reveal nodes
    const mutationObserver = new MutationObserver(() => observeAll());
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);
}
