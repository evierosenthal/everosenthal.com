// "Happy Birthday" celebration for Eve's birthday.
//
// Included by index.html. On July 21st
// every year (the visitor's local date) it covers the page with fireworks,
// cakes, party hats, balloons and confetti, then shows the birthday message.
// It replays on every page load that day; a click or any key dismisses it.
//
// To preview on any other day, add ?birthday to the homepage URL.
//
// Ported from the same celebration on judyrosenthal.com.
(function () {
  'use strict';

  var LINES = [
    { text: 'HAPPY BIRTHDAY' },
    { text: 'EVE ROSENTHAL!' },
    { text: 'JULY 21ST', small: true }
  ];
  var LABEL = 'Happy Birthday Eve Rosenthal! July 21st';

  var CSS = `
  .birthday {
    position: fixed;
    inset: 0;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    cursor: pointer;
    background: radial-gradient(ellipse at 50% 60%, rgba(30, 18, 60, 0.88), rgba(4, 3, 14, 0.95));
    opacity: 0;
    transition: opacity 0.6s ease;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }
  .birthday[hidden] {
    display: none;
  }
  .birthday.is-active {
    opacity: 1;
  }
  .birthday.is-leaving {
    opacity: 0;
  }

  .birthday-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .birthday-message {
    position: relative;
    margin: 0;
    padding: 0 3vw;
    text-align: center;
    font-family: 'Fredoka', 'Trebuchet MS', sans-serif;
    font-weight: 700;
    font-size: clamp(1.9rem, 8.4vw, 9rem);
    line-height: 1.08;
    letter-spacing: 0.04em;
  }
  .birthday-line {
    display: block;
    white-space: nowrap;
  }
  .birthday-line--small {
    margin-top: 0.35em;
    font-size: 0.55em;
    letter-spacing: 0.14em;
  }
  .birthday-word {
    display: inline-block;
  }
  .birthday-word + .birthday-word {
    margin-left: 0.32em;
  }
  .birthday-letter {
    display: inline-block;
    color: #ffd76a;
    background: linear-gradient(180deg, #fff6cf 0%, #ffd25e 45%, #ff8f4d 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 0 0.12em rgba(255, 190, 90, 0.75)) drop-shadow(0 0.05em 0.02em rgba(0, 0, 0, 0.6));
    opacity: 0;
    transform: translateY(0.6em) scale(0.2) rotate(-18deg);
  }
  .birthday.show-message .birthday-letter {
    animation:
      birthday-pop 0.7s cubic-bezier(0.2, 1.5, 0.4, 1) forwards,
      birthday-bob 2.6s ease-in-out infinite;
    animation-delay:
      calc(var(--i) * 55ms),
      calc(var(--i) * 55ms + 0.7s);
  }

  .birthday-hint {
    position: absolute;
    bottom: 5vh;
    left: 0;
    right: 0;
    margin: 0;
    text-align: center;
    font-family: 'Fredoka', 'Trebuchet MS', sans-serif;
    font-size: max(0.85rem, 1.5vw);
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.7);
    opacity: 0;
    transition: opacity 1.2s ease 2.2s;
  }
  .birthday.show-message .birthday-hint {
    opacity: 1;
  }

  @keyframes birthday-pop {
    to {
      opacity: 1;
      transform: none;
    }
  }
  @keyframes birthday-bob {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-0.07em); }
  }

  /* Narrow screens: one word per line so the text can stay big. */
  @media (max-width: 600px) {
    .birthday-message {
      font-size: 13.5vw;
    }
    .birthday-word {
      display: block;
    }
    .birthday-word + .birthday-word {
      margin-left: 0;
    }
    .birthday-line--small .birthday-word {
      display: inline-block;
    }
    .birthday-line--small .birthday-word + .birthday-word {
      margin-left: 0.32em;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .birthday.show-message .birthday-letter {
      animation: none;
      opacity: 1;
      transform: none;
    }
    .birthday-hint {
      transition: none;
    }
  }
`;

  // Builds the overlay (hidden) and adds its styles to the page. The text uses
  // Fredoka, the display font index.html already loads.
  function build() {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var root = document.createElement('div');
    root.id = 'birthday-celebration';
    root.className = 'birthday';
    root.hidden = true;

    ['fireworks', 'props'].forEach(function (layer) {
      var canvas = document.createElement('canvas');
      canvas.className = 'birthday-canvas';
      canvas.setAttribute('data-layer', layer);
      root.appendChild(canvas);
    });

    var message = document.createElement('h1');
    message.className = 'birthday-message';
    message.setAttribute('aria-label', LABEL);
    var letterIndex = 0;
    LINES.forEach(function (line) {
      var lineEl = document.createElement('span');
      lineEl.className = 'birthday-line' + (line.small ? ' birthday-line--small' : '');
      lineEl.setAttribute('aria-hidden', 'true');
      line.text.split(' ').forEach(function (word) {
        var wordEl = document.createElement('span');
        wordEl.className = 'birthday-word';
        word.split('').forEach(function (ch) {
          var letter = document.createElement('span');
          letter.className = 'birthday-letter';
          letter.style.setProperty('--i', String(letterIndex++));
          letter.textContent = ch;
          wordEl.appendChild(letter);
        });
        lineEl.appendChild(wordEl);
      });
      message.appendChild(lineEl);
    });
    root.appendChild(message);

    var hint = document.createElement('p');
    hint.className = 'birthday-hint';
    hint.textContent = 'Click anywhere to continue';
    root.appendChild(hint);

    document.body.appendChild(root);
    return root;
  }

  const BIRTHDAY_MONTH = 6; // July (0-based)
  const BIRTHDAY_DAY = 21;
  const MESSAGE_AT = 4600;
  function isBirthday() {
    if (new URLSearchParams(location.search).has("birthday")) return true;
    const now = /* @__PURE__ */ new Date();
    return now.getMonth() === BIRTHDAY_MONTH && now.getDate() === BIRTHDAY_DAY;
  }
  function celebrate(root) {
    const fxCanvas = root.querySelector('[data-layer="fireworks"]');
    const propCanvas = root.querySelector('[data-layer="props"]');
    const fx = fxCanvas.getContext("2d");
    const pc = propCanvas.getContext("2d");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let done = false;
    const timers = [];
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      for (const c of [fxCanvas, propCanvas]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
        c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
    function dismiss() {
      if (done) return;
      done = true;
      root.classList.add("is-leaving");
      timers.forEach((t) => clearTimeout(t));
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", dismiss);
      setTimeout(() => {
        cancelAnimationFrame(raf);
        root.remove();
      }, 650);
    }
    root.hidden = false;
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", dismiss);
    root.addEventListener("click", dismiss);
    void root.offsetWidth;
    root.classList.add("is-active");
    if (reducedMotion) {
      root.classList.add("show-message");
      return;
    }
    const rand = (min, max) => min + Math.random() * (max - min);
    const sparks = [];
    const rockets = [];
    const props = [];
    // Cakes, cupcake, present, party popper, party face, cake slice (the balloon
  // is further down), written as escapes so the file stays plain ASCII.
  const EMOJI = ["\uD83C\uDF82", "\uD83C\uDF82", "\uD83C\uDF82", "\uD83E\uDDC1", "\uD83C\uDF81", "\uD83C\uDF89", "\uD83E\uDD73", "\uD83C\uDF70"];
    const scale = () => Math.max(0.6, Math.min(1.25, w / 1100));
    function launch(x = rand(0.12, 0.88) * w, targetY = rand(0.1, 0.5) * h) {
      const vy = -rand(9, 12) * Math.sqrt(h / 800);
      rockets.push({ x, y: h + 10, vx: rand(-0.8, 0.8), vy, targetY, hue: rand(0, 360) });
    }
    function explode(x, y, hue) {
      if (sparks.length > 1600) return;
      const count = Math.round(rand(70, 110));
      const power = rand(4.5, 8) * scale();
      const style = Math.random();
      for (let i = 0; i < count; i++) {
        const angle = i / count * Math.PI * 2 + rand(-0.05, 0.05);
        const speed = style < 0.25 ? power : power * Math.sqrt(Math.random());
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: rand(8e-3, 0.018),
          hue: style > 0.7 && i % 2 ? (hue + 150) % 360 : hue + rand(-12, 12),
          size: rand(1.4, 2.8) * scale(),
          twinkle: Math.random() < 0.3
        });
      }
    }
    function spawnProp(fromBottom = false) {
      const roll = Math.random();
      const base = scale();
      if (fromBottom) {
        props.push({
          kind: "emoji",
          char: "\uD83C\uDF88",
          hue: 0,
          x: rand(0.05, 0.95) * w,
          y: h + 60,
          vx: rand(-0.3, 0.3),
          vy: -rand(1.4, 2.6),
          rot: 0,
          vr: 0,
          size: rand(40, 64) * base,
          phase: rand(0, 6.28)
        });
        return;
      }
      const kind = roll < 0.4 ? "emoji" : roll < 0.62 ? "hat" : "confetti";
      const size = kind === "confetti" ? rand(7, 13) : rand(34, 62) * base;
      props.push({
        kind,
        char: EMOJI[Math.floor(Math.random() * EMOJI.length)],
        hue: rand(0, 360),
        x: rand(0, 1) * w,
        y: -70,
        vx: rand(-0.6, 0.6),
        vy: kind === "confetti" ? rand(1.5, 3.2) : rand(1.6, 3.4),
        rot: rand(-0.5, 0.5),
        vr: kind === "confetti" ? rand(-0.2, 0.2) : rand(-0.025, 0.025),
        size,
        phase: rand(0, 6.28)
      });
    }
    function drawHat(ctx, size, hue) {
      const half = size * 0.42;
      const top = -size * 0.55;
      const bottom = size * 0.45;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, top);
      ctx.lineTo(half, bottom);
      ctx.quadraticCurveTo(0, bottom + size * 0.12, -half, bottom);
      ctx.closePath();
      ctx.fillStyle = `hsl(${hue} 85% 58%)`;
      ctx.fill();
      ctx.clip();
      ctx.strokeStyle = `hsl(${(hue + 160) % 360} 95% 70%)`;
      ctx.lineWidth = size * 0.09;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-size, top + i * size * 0.3 + size);
        ctx.lineTo(size, top + i * size * 0.3);
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = "#fff3c4";
      for (let i = 0; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(-half + i / 4 * half * 2, bottom + size * 0.03, size * 0.085, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, top, size * 0.13, 0, Math.PI * 2);
      ctx.fillStyle = "#ffe27a";
      ctx.fill();
    }
    const start = performance.now();
    let last = start;
    let nextRocket = 0;
    let nextProp = 300;
    let nextBalloon = 900;
    let messageShown = false;
    function frame(now) {
      if (done) return;
      raf = requestAnimationFrame(frame);
      const elapsed = now - start;
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;
      if (elapsed > nextRocket) {
        launch();
        nextRocket = elapsed + (messageShown ? rand(700, 1500) : rand(180, 520));
      }
      if (elapsed > nextProp) {
        spawnProp();
        nextProp = elapsed + (messageShown ? rand(160, 320) : rand(60, 150));
      }
      if (elapsed > nextBalloon) {
        spawnProp(true);
        nextBalloon = elapsed + (messageShown ? rand(900, 1700) : rand(350, 700));
      }
      if (!messageShown && elapsed > MESSAGE_AT) {
        messageShown = true;
        for (let i = 0; i < 7; i++) {
          timers.push(window.setTimeout(() => launch((i + 0.5) / 7 * w, rand(0.12, 0.38) * h), i * 90));
        }
        root.classList.add("show-message");
      }
      fx.globalCompositeOperation = "destination-out";
      fx.fillStyle = `rgba(0, 0, 0, ${Math.min(1, 0.2 * dt)})`;
      fx.fillRect(0, 0, w, h);
      fx.globalCompositeOperation = "lighter";
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 0.09 * dt;
        fx.fillStyle = "rgba(255, 230, 170, 0.95)";
        fx.beginPath();
        fx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        fx.fill();
        if (r.y <= r.targetY || r.vy >= -1) {
          explode(r.x, r.y, r.hue);
          rockets.splice(i, 1);
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const drag = Math.pow(0.975, dt);
        s.vx *= drag;
        s.vy = s.vy * drag + 0.06 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= s.decay * dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const alpha = s.twinkle && s.life < 0.5 ? s.life * (Math.random() > 0.5 ? 1.6 : 0.2) : s.life;
        fx.fillStyle = `hsla(${s.hue}, 100%, ${55 + s.life * 25}%, ${Math.min(1, alpha)})`;
        fx.beginPath();
        fx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        fx.fill();
      }
      pc.clearRect(0, 0, w, h);
      pc.textAlign = "center";
      pc.textBaseline = "middle";
      for (let i = props.length - 1; i >= 0; i--) {
        const p = props[i];
        p.phase += 0.03 * dt;
        p.x += (p.vx + Math.sin(p.phase) * 0.7) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 90 || p.y < -120) {
          props.splice(i, 1);
          continue;
        }
        pc.save();
        pc.translate(p.x, p.y);
        if (p.kind === "confetti") {
          pc.rotate(p.rot);
          pc.scale(1, Math.cos(p.phase * 3));
          pc.fillStyle = `hsl(${p.hue} 90% 62%)`;
          pc.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else if (p.kind === "hat") {
          pc.rotate(p.rot + Math.sin(p.phase) * 0.25);
          drawHat(pc, p.size, p.hue);
        } else {
          pc.rotate(p.char === "\uD83C\uDF88" ? Math.sin(p.phase) * 0.12 : p.rot + Math.sin(p.phase) * 0.2);
          pc.font = `${p.size}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
          pc.fillText(p.char, 0, 0);
        }
        pc.restore();
      }
    }
    for (let i = 0; i < 4; i++) timers.push(window.setTimeout(() => launch(), i * 140));
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (isBirthday()) celebrate(build());
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
