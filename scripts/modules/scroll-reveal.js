/*
 * One reveal, one class: `.reveal` starts dimmed and 12px low (styles.css, only under
 * `prefers-reduced-motion: no-preference` and only while main.js has put `data-reveal`
 * on <html>), `.is-visible` puts it back.
 *
 * Everything is unobserved after its first pass — the page has no reason to animate a
 * card twice, and an idle landing page must not keep a callback alive.
 */
export function initScrollReveals() {
  const targets = Array.from(document.querySelectorAll('.reveal'));
  if (targets.length === 0) return;

  // No IntersectionObserver (or a browser that never fires it): show everything.
  if (typeof window.IntersectionObserver !== 'function') {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // A constructor or an `observe` that throws must not leave the page dimmed: show all.
  try {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    targets.forEach((el) => observer.observe(el));
  } catch {
    targets.forEach((el) => el.classList.add('is-visible'));
  }
}
