/* Appy lives on the word "Startups." in the home page heading.
   He sleeps behind it, wakes, hops up, walks out, says hi, walks back and sleeps again, on his own, for as long as the page is open.
   Browsers keep a page silent until the visitor has clicked, tapped or pressed a key once anywhere on it. He speaks on that very first touch, and once more by himself; after that
   only when the visitor presses the small speaker beside him. The voice needs appy-voice.mp3 and data-voice="on" on the script tag.
   Voice made with Pocket TTS by Kyutai (CC BY 4.0) from a Kokoro voice (Apache 2.0), then edited. */
(() => {
  const here = document.currentScript.src.replace(/[^/?]*(\?.*)?$/, ''), VOICE = document.currentScript.dataset.voice === 'on', ALOUD = 2;
  const line = document.querySelector('.hero-headline .hl-emerald');
  const h1 = line && line.closest('h1');
  if (!h1) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = document.createElement('style');
  css.textContent = `
.hero-headline{position:relative}
.appy-c{position:absolute;left:0;top:0;z-index:-1;pointer-events:none;will-change:transform}
.appy-b{position:absolute;left:0;top:0;z-index:4;display:flex;align-items:center;width:max-content;padding:.62em .95em;border:1px solid #CBD5EB;border-radius:2em 2em 2em .45em;background:#fff;color:#0D0D14;font:600 clamp(12.5px,1.25vw,18px)/1.1 Inter,system-ui,sans-serif;letter-spacing:-.01em;white-space:nowrap;pointer-events:none;box-shadow:0 10px 24px -12px rgba(13,13,20,.28);opacity:0;transform-origin:0 100%;scale:.6;visibility:hidden;transition:opacity .18s,scale .32s cubic-bezier(.3,1.5,.5,1),visibility 0s .32s}
.appy-b.on{opacity:1;scale:1;visibility:visible;transition:opacity .18s,scale .32s cubic-bezier(.3,1.5,.5,1)}
.appy-b b{color:#1D4ED8;font-weight:700}
.appy-s{position:absolute;left:0;top:0;z-index:4;width:44px;height:44px;margin:-22px 0 0 -22px;padding:0;border:0;background:none;color:#1D4ED8;cursor:pointer;opacity:0;visibility:hidden;transition:opacity .3s;-webkit-tap-highlight-color:transparent}
.appy-s.on{opacity:1;visibility:visible}
.appy-s svg{display:block;width:clamp(28px,2.4vw,34px);height:clamp(28px,2.4vw,34px);margin:auto;padding:.3rem;border:1px solid #CBD5EB;border-radius:50%;background:#fff;box-shadow:0 6px 14px -8px rgba(13,13,20,.35);transition:background .2s,color .2s}
.appy-s .cut,.appy-s .cut0{stroke-dasharray:21;stroke-dashoffset:21;opacity:0;transition:stroke-dashoffset .3s ease-out,opacity .1s .25s}
.appy-s .cut0{stroke:#fff;stroke-width:5.500}
.appy-s.wait .cut,.appy-s.wait .cut0{stroke-dashoffset:0;opacity:1}
.appy-s.wait svg{animation:appys 1.6s ease-out infinite}
@keyframes appys{0%{box-shadow:0 0 0 0 rgba(29,78,216,.45)}75%,100%{box-shadow:0 0 0 .8em rgba(29,78,216,0)}}
.appy-s.say svg{background:#1D4ED8;color:#fff}
@media (hover:hover){.appy-s:hover svg{background:#1D4ED8;color:#fff}.appy-s:hover .cut0{stroke:#1D4ED8}}
.appy-s:focus-visible{outline:none}.appy-s:focus-visible svg{outline:3px solid #1D4ED8;outline-offset:2px}
.appy-c{transition:opacity .14s}
.appy-z{position:absolute;left:0;top:0;z-index:2;pointer-events:none;font:700 1em Inter,system-ui,sans-serif;letter-spacing:0;color:#1D4ED8;transition:opacity .3s}
.appy-z i{position:absolute;font-style:normal;opacity:0;animation:appyz 1.8s linear infinite}
.appy-z i:nth-child(2){animation-delay:.5s}.appy-z i:nth-child(3){animation-delay:1s}
@keyframes appyz{0%{opacity:0;transform:translate(0,0) scale(.22)}18%{opacity:.85}70%{opacity:.6}100%{opacity:0;transform:translate(.95em,-1.35em) scale(.55)}}`;
  document.head.append(css);

  const el = (tag, cls) => Object.assign(document.createElement(tag), { className: cls });
  const cv = el('canvas', 'appy-c'), bub = el('span', 'appy-b'), spk = el('button', 'appy-s'), zz = el('span', 'appy-z');
  cv.setAttribute('aria-hidden', 'true'); zz.setAttribute('aria-hidden', 'true');
  bub.setAttribute('aria-hidden', 'true');
  bub.innerHTML = '<span>Hey! I’m <b>Appy!</b></span>';
  spk.type = 'button'; spk.title = 'Hear Appy'; spk.setAttribute('aria-label', 'Hear Appy say hello');
  spk.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.500h3l4-3.500v12l-4-3.500H3z" fill="currentColor"/><path d="M13 7.200a4 4 0 0 1 0 5.600M15.500 5a7 7 0 0 1 0 10"/><path class="cut0" d="M3.200 2.200l13.600 15.600"/><path class="cut" d="M3.200 2.200l13.600 15.600"/></svg>';
  zz.innerHTML = '<i>z</i><i>z</i><i>z</i>';
  // ---- where is the word? everything is measured from the live text, so it fits any screen
  const VW = 568, VH = 400, LINE = 384, ART = .96, SIZE = .18 / 77;   // clip size, the row his feet stand on, scale
  const WALKED = 354;                                                  // how far he walks, in drawing units
  let k = 0, x0 = 0, base = 0;
  const textRight = node => { const r = document.createRange(); r.selectNodeContents(node); return r.getBoundingClientRect().right; };
  function measure() {
    const o = h1.getBoundingClientRect(), fs = parseFloat(getComputedStyle(h1).fontSize);
    const p = document.createElement('span'); p.style.cssText = 'display:inline-block;width:0;height:0'; line.append(p);
    const baseline = line.offsetTop + p.getBoundingClientRect().bottom - line.getBoundingClientRect().top; p.remove();   // steady even while the line is still sliding in
    k = fs * SIZE;
    base = baseline - fs * .546;                                     // top of the small letters
    x0 = textRight(line.previousElementSibling) - o.left + fs * .1 - 64 * k;
    cv.style.width = VW * 2.5 * k + 'px'; cv.style.height = VH * 2.5 * k + 'px';
    cv.style.transform = `translate(${x0}px,${base - LINE * 2.5 * k}px)`;
    zz.style.transform = `translate(${x0 + 640 * k}px,${base - 470 * k}px)`;
  }
  function placeUI() {
    const left = x0 + WALKED * ART * k, o = h1.getBoundingClientRect();
    spk.style.left = Math.min(left + 985 * k + 24, document.documentElement.clientWidth - o.left - 24) + 'px'; spk.style.top = base - 215 * k + 'px';
    const w = bub.offsetWidth, h = bub.offsetHeight, copy = h1.parentElement.getBoundingClientRect().right,
      max = Math.min(document.documentElement.clientWidth - 8, copy + 46) - o.left - w;
    bub.style.left = Math.min(left + 985 * k, max) + 'px'; bub.style.top = base - 850 * k - h + 'px';
  }

  // ---- drawing: each clip holds the picture on top and its see-through mask below
  cv.width = VW; cv.height = VH;
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return;
  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return o; };
  const setup = () => {
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(u.x,clamp(u.y*.5,0.,.4985))).rgb;float a=clamp((texture2D(t,vec2(u.x,clamp(.5+u.y*.5,.5015,1.))).g-.03)/.94,0.,1.);gl_FragColor=vec4(c*a,a);}'));
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
  };
  setup(); cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', setup);
  const paint = v => { if (v.readyState < 2) return; gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };

  const clips = {};
  const clip = (name, loop) => clips[name] || (clips[name] = Object.assign(document.createElement('video'), { src: here + 'appy-' + name + '.mp4?v=4', muted: true, playsInline: true, loop: !!loop, preload: 'auto' }));
  let cur = null, run = 0, awake = true;
  const pause = ms => new Promise(r => setTimeout(r, ms));
  // plays a clip once (or round and round); gives 'end', 'cut' if something else took over, 'blocked' if the browser refused
  function play(name, { loop = false, began } = {}) {
    const me = ++run, v = clip(name, loop), old = cur;
    v.currentTime = 0; cur = v;
    return new Promise(async done => {
      for (; ;) {                                                              // a browser may interrupt a clip for a moment (another window on top, power saving): try again
        try { await v.play(); break; } catch (e) {
          if (me !== run) return done('cut');
          if (awake && (e.name === 'NotAllowedError' || e.name === 'NotSupportedError')) return done('blocked');
          await pause(300); if (me !== run) return done('cut');
        }
      }
      if (old && old !== v) old.pause();
      if (me === run && began) began(v);
      let last = -1, nudged = 0;
      const step = () => {
        if (me !== run) return done('cut');
        if (v.currentTime !== last && !v.seeking) { last = v.currentTime; paint(v); }
        if (v.ended) { paint(v); return done('end'); }
        if (v.paused && awake && performance.now() - nudged > 400) { nudged = performance.now(); v.play().catch(() => { }); }   // stopped from outside: carry on
        requestAnimationFrame(step);
      };
      step();
    });
  }

  // ---- his voice
  const Ctx = self.AudioContext || self.webkitAudioContext;
  let ac = null, sound = null, src = null, said = 0, asked = false;
  const hush = () => { if (src) { try { src.stop(); } catch { } src = null; } };
  function speak(v, loud) {
    hush();
    if (!ac || ac.state !== 'running' || !sound || !awake || (said >= ALOUD && !loud)) return;
    const r = bub.getBoundingClientRect(), top = document.elementFromPoint(r.left + 20, r.bottom + 6);
    if (!top || !top.closest('.hero')) return;                                 // a menu or pop-up is covering him: stay quiet
    src = ac.createBufferSource(); src.buffer = sound; src.connect(ac.destination);
    src.start(0, v.currentTime); said++; spk.classList.add('say');       // starts at the clip's own moment, so lips and voice match
  }
  async function voiceSetup() {
    if (!Ctx || !VOICE) return;
    ac = new Ctx();                                                            // already running where the browser allows sound at once
    const got = await fetch(here + 'appy-voice.mp3?v=3'); if (!got.ok) return;
    const raw = await got.arrayBuffer();
    // the first touch anywhere lets the browser play sound: he says hello right then
    const first = () => {
      if (ac.state !== 'running' || !sound) return;
      spk.classList.remove('wait');
      if (locked && !said && awake) { locked = false; greet(); }
    };
    let locked = false;
    ac.decodeAudioData(raw, b => { sound = b; first(); }, () => { });
    const wake = () => ac.state === 'running' ? first() : ac.resume().then(first, () => { });
    ['pointerup', 'touchend', 'click', 'keydown'].forEach(n => addEventListener(n, wake, true));
    await pause(250);
    if (ac.state !== 'running') { locked = true; placeUI(); spk.classList.add('on', 'wait'); }   // sound is still held back: show the speaker, crossed out, from the start
  }
  // one round is about eight seconds: sleep 1.1, wake and walk out 2.5, say hi 2, walk back and lie down 2.5
  async function life() {
    for (let straight = false, bye = 0; ;) {
      if (!straight) {
        zz.style.opacity = 1; const nap = await play('sleep'); zz.style.opacity = 0;
        const up = nap === 'end' ? await play('rise') : nap;
        if (up === 'blocked') return standing();
      }
      do {                                                                     // a press on the speaker brings him straight here, any time
        const loud = asked; asked = false; clearTimeout(bye); placeUI(); bub.classList.add('on');
        if (await play('hi', { began: v => { cv.style.opacity = 1; speak(v, loud); } }) === 'blocked') return standing();
        spk.classList.remove('say');
      } while (asked);
      if (sound && (said >= ALOUD || ac.state !== 'running')) spk.classList.add('on');
      bye = setTimeout(() => asked || bub.classList.remove('on'), 450);
      if (await play('back') === 'blocked') return standing();
      straight = asked;
    }
  }
  function greet() {                       // stop whatever he is doing and say hello now
    if (asked) return;
    asked = true; hush(); cv.style.opacity = 0;
    setTimeout(() => asked && run++, 140);
  }
  spk.addEventListener('click', () => {
    if (typeof gtag === 'function') gtag('event', 'appy_sound_click', { page: location.pathname });   // counted in Google Analytics
    if (ac && ac.state !== 'running') ac.resume().then(greet, () => { }); else greet();
  });
  function standing() {                    // calm version (reduced motion, or battery saver stopped the clips): just Appy, standing
    run++; zz.style.opacity = 0; placeUI(); bub.classList.add('on');
    const v = clip('idle'), first = () => { v.addEventListener('seeked', () => paint(v), { once: true }); v.currentTime = .01; };
    v.readyState >= 2 ? first() : v.addEventListener('loadeddata', first, { once: true });
  }
  async function start() {
    h1.append(cv, zz, bub, spk); zz.style.opacity = 0;
    if (document.fonts) await document.fonts.ready;
    measure(); addEventListener('resize', () => { measure(); placeUI(); });
    if (document.fonts) document.fonts.addEventListener('loadingdone', () => { measure(); placeUI(); });
    let seen = true; const upd = () => { awake = seen && !document.hidden; if (cur && !still) awake ? cur.paused && !cur.ended && cur.play().catch(() => { }) : (cur.pause(), hush()); };
    new IntersectionObserver(e => { seen = e[0].isIntersecting; upd(); }).observe(h1); document.addEventListener('visibilitychange', upd);
    if (still) return standing();
    voiceSetup().catch(() => { }); life();
    setTimeout(() => ['rise', 'hi', 'back'].forEach(n => clip(n)), 400);
  }
  const go = () => (self.requestIdleCallback || setTimeout)(() => start().catch(() => { }), { timeout: 1500 });
  document.readyState === 'complete' ? go() : addEventListener('load', go);
})();
