import { initI18n } from './modules/i18n.js';
import { initFlowScene } from './modules/flow-scene.js';
import { initNavigation } from './modules/navigation.js';
import { initScrollReveals } from './modules/scroll-reveal.js';
import { initClientBridge } from './modules/client-bridge.js';

/* The reveal CSS hides `.reveal` only while this attribute is on <html> (styles.css).
 * Setting it here, as this module's first statement, is what makes a script that never
 * ran — a partial copy of the folder, a module that 404s — leave the copy readable. */
document.documentElement.dataset.reveal = '';

/*
 * The landing page's whole runtime: a dictionary, a header class, a reveal observer
 * and the two shell buttons, plus LP15's isolated SVG hero flow. Its clock only runs
 * while visible and recently active; the static img remains the failure fallback.
 * The canvas particle field, card tilt and counting numbers were retired with LP1.
 */
/* Each step is isolated: the scroll reveal starts the sections at opacity 0, so a
 * throw in an earlier step would otherwise leave the page blank rather than merely
 * unpolished. Whatever fails, the copy still has to be readable. */
function run(name, fn) {
  try {
    fn();
  } catch (error) {
    console.error(`home: ${name} failed`, error);
  }
}

function start() {
  run('i18n', initI18n);
  run('flow-scene', initFlowScene);
  run('navigation', initNavigation);
  run('scroll-reveal', initScrollReveals);
  // The SDK handshake is the only async step; a missing host is handled inside.
  run('client-bridge', () => {
    initClientBridge().catch((error) => console.error('home: client-bridge failed', error));
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
