/*
 * Header state, in-page anchors and the right-hand section index (LP2 §1 E4).
 *
 * The scrolled look is a CLASS on the header (`.is-scrolled`), never inline styles:
 * the colours belong to styles.css so an operator restyling the folder does not have
 * to fight a script that keeps writing over them. The index highlight is the same
 * idea in attribute form — `aria-current="true"` on one link, nothing else touched.
 *
 * The top bar carries no section links any more, so the only anchors on the page are
 * the seven index links and the lockup's jump back to the hero.
 */

/**
 * The landing point of an in-page jump, read at click time from the same `--header-h`
 * the sticky header and the sections' `scroll-margin-top: calc(var(--header-h) + 16px)`
 * use — so a restyled header cannot leave this script scrolling to the wrong place.
 */
function headerOffset() {
  const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
  return headerH + 16;
}

/**
 * One IntersectionObserver for all seven sections. The root margin leaves a band across
 * the middle tenth of the viewport; the section occupying it is the one the reader is in.
 * Several sections can touch the band during a fast scroll, so the winner is the first in
 * DOCUMENT order — deterministic, and it never flickers backwards.
 *
 * The markup ships with no `aria-current` at all: if this never runs (no observer, a
 * throw, a partial folder copy) the index is still seven working anchors.
 */
function initSectionIndex() {
  const links = Array.from(document.querySelectorAll('.index a[href^="#"]'));
  if (links.length === 0) return;

  /** section -> its index link, in document order. */
  const targets = new Map();
  links.forEach((link) => {
    const href = link.getAttribute('href');
    const section = href && href.length > 1 ? document.querySelector(href) : null;
    if (section) targets.set(section, link);
  });
  if (targets.size === 0) return;

  const setCurrent = (current) => {
    links.forEach((link) => {
      if (link === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  if (typeof window.IntersectionObserver !== 'function') return;

  const inBand = new Set();

  try {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) inBand.add(entry.target);
          else inBand.delete(entry.target);
        });

        let current = null;
        targets.forEach((link, section) => {
          if (current === null && inBand.has(section)) current = link;
        });
        // Nothing in the band (the hero, or the footer past the last section): no
        // section is current, and the index shows plain numerals again.
        setCurrent(current);
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );

    targets.forEach((_link, section) => observer.observe(section));
  } catch {
    /* No highlight; every index link still scrolls. */
  }
}

export function initNavigation() {
  const header = document.querySelector('.site-header');
  if (header) {
    const update = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset();
      window.scrollTo({
        top: Math.max(top, 0),
        behavior: reduceMotion.matches ? 'auto' : 'smooth',
      });
      // Keep the address and the keyboard in step with the scroll: the section becomes
      // linkable, and the next Tab continues inside it instead of down the rail.
      history.pushState(null, '', href);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  initSectionIndex();
}
