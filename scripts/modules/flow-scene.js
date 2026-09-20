import { translations } from './i18n.js';

/*
 * LP15: the approved M9 / LP14 front view, promoted without changing its artwork.
 * One 14-second timeline; render(t) applies the entire SVG + HTML pose synchronously.
 * No geometry is read in render: labels have fixed world-space anchors and widths,
 * so the existing i18n hooks can change text without a second dictionary or measuring
 * text. CSS percentages/cqw keep the same anchors through language and size changes.
 */
export function initFlowScene() {
  const figure = document.getElementById('vd-flow-figure');
  if (!figure || figure.dataset.mode !== 'fallback') return;

  const fallback = figure.querySelector('.hero-shot');
  const visual = figure.querySelector('.hero-figure');
  const stage = figure.querySelector('.vd-flow-stage');
  const svg = figure.querySelector('#vd-flow-svg');
  const controls = figure.querySelector('#vd-flow-controls');
  const toggle = figure.querySelector('#vd-flow-toggle');
  const replayButton = figure.querySelector('#vd-flow-replay');
  const cleanups = [];
  let failed = false, raf = 0, idleTimer = 0, observer = null;
  let lastFrame = null;

  function description(key) {
    visual.dataset.i18nAria = key;
    const dict = translations[document.documentElement.lang] ?? translations['zh-TW'];
    visual.setAttribute('aria-label', dict[key]);
  }
  function stopFrame() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    lastFrame = null;
  }
  function clearIdle() {
    clearTimeout(idleTimer);
    idleTimer = 0;
  }
  function fail(error) {
    if (failed) return;
    failed = true;
    // Restore the image before cleanup, including exceptions in a later rAF or event.
    if (fallback) fallback.hidden = false;
    if (stage) stage.hidden = true;
    if (controls) controls.hidden = true;
    figure.dataset.mode = 'failed';
    figure.dataset.playing = 'false';
    if (visual) description('flow.fallback');
    stopFrame();
    clearIdle();
    observer?.disconnect();
    cleanups.splice(0).forEach(remove => remove());
    delete window.__vdFlow;
    console.error('home: flow-scene failed', error);
  }
  const guard = fn => (...args) => {
    if (failed) return;
    try { return fn(...args); } catch (error) { fail(error); }
  };
  function listen(target, name, fn, options) {
    const handler = guard(fn);
    target.addEventListener(name, handler, options);
    cleanups.push(() => target.removeEventListener(name, handler, options));
  }

  try {
    if (!fallback || !visual || !stage || !svg || !controls || !toggle || !replayButton) {
      throw new Error('Incomplete hero flow markup');
    }
    const buttons = [...controls.querySelectorAll('[data-beat]')];
    const current = [...controls.querySelectorAll('[data-current-beat]')];
    const labels = [...stage.querySelectorAll('.vd-flow-label')];
    if (buttons.length !== 6 || current.length !== 6) throw new Error('Incomplete hero flow controls');
    const ranges = [[0, 2.2], [2.2, 4.2], [4.2, 6.6], [6.6, 9], [9, 11.2], [11.2, 14]];
    const lights = ['vd-flow-runbook-light', 'vd-flow-package-light', 'vd-flow-template-light', 'vd-flow-execution-light', 'vd-flow-result-light', 'vd-flow-window-light'];
    const projection = Object.freeze({
      a: 1, b: 0, c: 0, d: 1, angleDegrees: 0,
    });
    // LP14 front-view coordinates. Both centers stay on screen y=340 while
    // zooming; camera travel is horizontal along their shared world y=325.
    // Wide fits x=0..1580 into x=60..1140, exactly 5% blank on either side.
    const cameras = Object.freeze({
      left: Object.freeze({x: 152, y: -115, scale: 1.4}),
      right: Object.freeze({x: -1164, y: -115, scale: 1.4}),
      wide: Object.freeze({x: 60, y: 340 - 325 * 54 / 79, scale: 54 / 79}),
    });
    const places = ['left', 'left', 'wide', 'right', 'wide', 'left'];
    const cameraKeys = [
      [0, 'left'], [3.6, 'left'], [4.2, 'wide'], [6, 'wide'],
      [6.6, 'right'], [8.4, 'right'], [9, 'wide'], [10.6, 'wide'],
      [11.2, 'left'], [14, 'left'],
    ];
    const stageCenterX = (cameras.wide.x + 790 * cameras.wide.scale) / 1200;
    const labelCamera = document.getElementById('vd-flow-label-camera');
    const rotations = Object.freeze([]);

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let t = 12.6, selected = 6, camera = cameras.wide, place = 'wide';
    let wanted = false, playing = false, visible = false, idle = false, staticMode = true;
    let lastActivity = performance.now();
    const beats = () => ranges.map(([start, end], index) => ({
      id: index + 1, name: buttons[index].getAttribute('aria-label').slice(3), start, end,
    }));
    let controlBeat = null, controlPlaying = null, controlReplay = null;
    function updateControlState() {
      // Do not rewrite accessibility attributes on every animation frame.
      if (controlPlaying !== playing) {
        controlPlaying = playing;
        figure.dataset.playing = String(playing);
        toggle.children[0].hidden = !playing;
        toggle.children[1].hidden = playing;
        toggle.setAttribute('aria-pressed', String(playing));
      }
      const replaying = wanted && t === 0;
      if (controlReplay !== replaying) {
        controlReplay = replaying;
        replayButton.setAttribute('aria-pressed', String(replaying));
      }
      if (controlBeat !== selected) {
        controlBeat = selected;
        buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.beat) === selected)));
        current.forEach(el => { el.hidden = Number(el.dataset.currentBeat) !== selected; });
      }
    }
    const nodes = new Map([...svg.querySelectorAll('[id]')].map(el => [el.id, el]));
    const valueCache = new Map();
    const phaseLabels = labels.map(el => ({
      el,
      phases: el.dataset.beats?.split(' ').map(Number),
      inWorld: el.parentElement === labelCamera,
      x: parseFloat(el.style.getPropertyValue('--x')) * 12,
      y: parseFloat(el.style.getPropertyValue('--y')) * 7.6,
    }));
    const clamp = x => Math.max(0, Math.min(1, x));
    const progress = (t, a, b) => clamp((t - a) / (b - a));
    const cubic = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    const out = u => 1 - Math.pow(1 - u, 3);
    const lerp = (a, b, u) => a + (b - a) * u;
    const pulse = (t, a, b) => t > a && t < b ? Math.sin(Math.PI * progress(t, a, b)) : 0;
    const fmt = n => String(Math.round(n * 10000) / 10000);
    const pose = (x, y, s = 1) => `translate(${fmt(x)} ${fmt(y)}) scale(${fmt(s)})`;
    function cameraAt(seconds) {
      const i = cameraKeys.findIndex(([at]) => seconds < at);
      const [a, from] = cameraKeys[i - 1];
      const [b, to] = cameraKeys[i];
      const u = cubic(progress(seconds, a, b));
      return Object.fromEntries(['x', 'y', 'scale'].map(key => [key, lerp(cameras[from][key], cameras[to][key], u)]));
    }
    function set(id, attribute, value) {
      const key = id + ':' + attribute;
      const text = String(value);
      if (valueCache.get(key) === text) return;
      nodes.get(id).setAttribute(attribute, text);
      valueCache.set(key, text);
    }
    const opacity = (id, value) => set(id, 'opacity', fmt(value));
    // This is the only renderer. It reads t and constants, never the previous
    // frame, elapsed wall time, pointer position or any DOM geometry.
    function render(seconds, staticWide = false) {
      t = seconds;
      selected = ranges.findIndex(([, end]) => t < end) + 1;
      camera = staticWide ? cameras.wide : cameraAt(t);
      place = staticWide ? 'wide' : places[selected - 1];
      // SVG and front-facing HTML share a camera in this synchronous call.
      set('vd-flow-camera', 'transform', pose(camera.x, camera.y, camera.scale));
      labelCamera.style.transform = `translate(${fmt(camera.x / 12)}%,${fmt(camera.y / 7.6)}%) scale(${fmt(camera.scale)})`;
      const end = ranges[selected - 1][1];
      const handoff = 1 - progress(t, end - .06, end);
      lights.forEach((id, index) => opacity(id, index === selected - 1 ? handoff : 0));

      // The definition stays large for beat 1. Beat 2 folds its original into
      // the package; only after the template takes focus does the package park.
      const fold = cubic(progress(t, 2.2, 2.95));
      const park = cubic(progress(t, 4.2, 4.7));
      set('vd-flow-original', 'transform', pose(lerp(180, 32, fold), 177, lerp(1, .18, fold)));
      const packagePose = pose(lerp(150, 32, park), 187, lerp(1, .18, park));
      set('vd-flow-package', 'transform', packagePose);
      set('vd-flow-wrapper', 'transform', packagePose);
      opacity('vd-flow-wrapper', selected === 1 ? 0 : 1);
      opacity('vd-flow-package', selected === 1 ? .14 : 1);
      const spread = 1 - cubic(progress(t, 2.2, 3.2));
      opacity('vd-flow-package-layers', selected === 1 ? .3 : 1);
      set('vd-flow-layer-page', 'transform', `translate(${fmt(36 * spread)} 0)`);
      set('vd-flow-layer-folder', 'transform', `translate(${fmt(26 * spread)} 0)`);
      set('vd-flow-layer-config', 'transform', `translate(${fmt(-20 * spread)} 0)`);
      opacity('vd-flow-scan', selected === 1 ? pulse(t, .55, 1.15) : 0);
      set('vd-flow-scan', 'transform', `translate(${fmt(338 * progress(t, .55, 1.15))} 0)`);
      [1, 2, 3].forEach((part, index) => opacity(`vd-flow-step-${part}`, out(progress(t, .55 + index * .2, .75 + index * .2))));

      // One horizontal track: y=325 on both trips. The bright segment is attached
      // to its traveller, never painted across the whole track or left behind.
      const dispatch = cubic(progress(t, 4.45, 6.4));
      const dispatchX = lerp(320, 1260, dispatch);
      set('vd-flow-template', 'transform', pose(dispatchX, 325));
      set('vd-flow-dispatch-trail', 'transform', pose(dispatchX, 325));
      opacity('vd-flow-template', selected === 3 ? 1 : 0);
      opacity('vd-flow-dispatch-trail', selected === 3 ? .82 * pulse(t, 4.45, 6.4) : 0);

      const run = selected === 4;
      opacity('vd-flow-execution', run ? 1 : 0);
      opacity('vd-flow-compute-done', t >= 8.6 ? (run ? .3 : 1) : 0);
      const brackets = 8 * (1 - cubic(progress(t, 6.6, 7.3)) + out(progress(t, 8.65, 9)));
      set('vd-flow-bracket-left', 'transform', `translate(${fmt(-brackets)} 0)`);
      set('vd-flow-bracket-right', 'transform', `translate(${fmt(brackets)} 0)`);
      set('vd-flow-progress', 'stroke-dashoffset', fmt(1 - progress(t, 7.3, 8.4)));
      opacity('vd-flow-shares', run ? 1 - out(progress(t, 8.4, 8.94)) : 0);
      [1, 2, 3, 4, 5, 6].forEach((part, index) => opacity(`vd-flow-share-${part}`, out(progress(t, 6.68 + index * .19, 6.88 + index * .19))));

      const returning = cubic(progress(t, 9.3, 10.7));
      const returnX = lerp(1260, 320, returning);
      set('vd-flow-result', 'transform', pose(returnX, 325));
      set('vd-flow-return-trail', 'transform', pose(returnX, 325));
      opacity('vd-flow-result', selected === 5 ? 1 : 0);
      opacity('vd-flow-return-trail', selected === 5 ? .78 * pulse(t, 9.3, 10.7) : 0);

      const expand = out(progress(t, 11.2, 12.1));
      // Every hero is at least 340 units tall: 340 * 54/79 / 760 > 30%,
      // including the wide camera at handoffs and in the static fallback.
      // The original parks at x=32..115; the result opens at x=150..610.
      set('vd-flow-window', 'transform', pose(150, lerp(185, 177, expand)));
      opacity('vd-flow-window', selected === 6 ? 1 : selected === 5 ? .5 * progress(t, 10.6, 11.14) : 0);
      opacity('vd-flow-window-content', selected === 6 ? 1 : 0);
      opacity('vd-flow-loop', selected === 6 ? 1 : 0);
      set('vd-flow-loop', 'stroke-dashoffset', fmt(1 - cubic(progress(t, 11.8, 12.6))));

      phaseLabels.forEach(({el, phases, inWorld, x, y}) => {
        const anchor = el.dataset.anchor;
        const point = {x: anchor ? (anchor === 'template' ? dispatchX : returnX) : x, y};
        // Result labels travel vertically with the opening window. Traveller
        // labels have their own lane below both boards, clear of chrome/slots.
        if (el.classList.contains('vd-flow-label--window') && phases?.includes(6)) point.y += 8 * (1 - expand);
        if (anchor || point.y !== y || phases?.includes(6)) {
          el.style.transform = `translate(${fmt((point.x - x) / 12)}cqw,${fmt((point.y - y) / 12)}cqw)`;
        }
        const sx = inWorld ? camera.x + point.x * camera.scale : point.x;
        const sy = inWorld ? camera.y + point.y * camera.scale : point.y;
        const hidden = Boolean(phases && !phases.includes(selected)) || sx < 0 || sx > 1140 || sy < 0 || sy > 725;
        if (el.hidden !== hidden) el.hidden = hidden;
      });
      updateControlState();
    }

    function scheduleIdle() {
      clearIdle();
      if (!playing) return;
      idleTimer = setTimeout(guard(() => {
        idleTimer = 0;
        reconcile();
      }), Math.max(1, 120000 - (performance.now() - lastActivity)));
    }
    function reconcile() {
      idle = performance.now() - lastActivity >= 120000;
      playing = !staticMode && wanted && visible && !document.hidden && !idle;
      if (playing) {
        if (!raf) raf = requestAnimationFrame(guard(frame));
        if (!idleTimer) scheduleIdle();
      } else {
        stopFrame();
        clearIdle();
      }
      updateControlState();
    }
    function frame(now) {
      raf = 0;
      idle = performance.now() - lastActivity >= 120000;
      if (staticMode || !wanted || !visible || document.hidden || idle) {
        reconcile();
        return;
      }
      // Resume from the frozen frame; time spent offscreen/hidden is never advanced.
      if (lastFrame !== null) render((t + Math.max(0, now - lastFrame) / 1000) % 14);
      lastFrame = now;
      raf = requestAnimationFrame(guard(frame));
    }
    function activity() {
      lastActivity = performance.now();
      if (idle) reconcile();
    }
    function observe() {
      if (observer) return;
      // Read once before render writes. Subsequent visibility arrives from the observer.
      const rect = figure.getBoundingClientRect();
      visible = rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
      observer = new IntersectionObserver(guard(entries => {
        const entry = entries[entries.length - 1];
        visible = entry.isIntersecting && entry.intersectionRatio > 0;
        reconcile();
      }), {threshold: [0, .01]});
      observer.observe(figure);
    }
    function configure() {
      const nextStatic = innerWidth < 700 || reduced.matches;
      if (!nextStatic) observe();
      figure.dataset.mode = nextStatic ? (innerWidth < 700 ? 'narrow' : 'reduced-motion') : 'animated';
      controls.hidden = nextStatic;
      if (nextStatic) {
        staticMode = true;
        wanted = false;
        reconcile();
        render(12.6, true);
      } else if (staticMode) {
        staticMode = false;
        wanted = true;
        lastActivity = performance.now();
        render(0);
        reconcile();
      }
    }
    function debug() {
      return {
        t, beat: selected, playing,
        highlightId: lights[selected - 1],
        visibleLabels: labels.filter(el => !el.hidden).map(el => el.textContent),
        elementCount: figure.querySelectorAll('*').length,
        svgElements: svg.querySelectorAll('*').length + 1,
        mode: figure.dataset.mode,
        pauseReasons: staticMode ? [figure.dataset.mode] :
          [!wanted && 'manual', !visible && 'offscreen', document.hidden && 'hidden', idle && 'idle'].filter(Boolean),
        place, camera: {...camera},
        trackDirection: selected === 3 ? 'out' : selected === 5 ? 'back' : 'idle',
        projection, stageCenterX, rotations,
      };
    }
    const probe = Object.freeze({
      get t() { return t; },
      get beat() { return selected; },
      get playing() { return playing; },
      get place() { return place; },
      get beats() { return beats(); },
      seek: guard(value => {
        if (typeof value !== 'number' || !Number.isFinite(value)) throw new TypeError('Flow seek expects finite seconds');
        wanted = false;
        reconcile();
        render(staticMode ? 12.6 : Math.max(0, value) % 14, staticMode);
        return debug();
      }),
      play: guard(() => {
        if (staticMode) return;
        wanted = true;
        lastActivity = performance.now();
        reconcile();
      }),
      pause: guard(() => { wanted = false; reconcile(); }),
      replay: guard(() => {
        if (staticMode) return;
        wanted = true;
        lastActivity = performance.now();
        render(0);
        reconcile();
      }),
      debug,
    });
    listen(toggle, 'click', () => playing ? probe.pause() : probe.play());
    listen(replayButton, 'click', () => probe.replay());
    buttons.forEach((button, index) => listen(button, 'click', () => probe.seek(ranges[index][0])));
    listen(window, 'resize', configure, {passive: true});
    listen(reduced, 'change', configure);
    listen(document, 'visibilitychange', reconcile);
    ['pointermove', 'pointerdown', 'keydown', 'scroll', 'wheel'].forEach(name =>
      listen(window, name, activity, {passive: true}));
    configure();
    // Commit the enhancement only after setup and the first full render have succeeded.
    description('flow.description');
    stage.hidden = false;
    fallback.hidden = true;
    window.__vdFlow = probe;
  } catch (error) {
    fail(error);
  }
}
