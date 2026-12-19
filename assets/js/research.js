(() => {
  'use strict';
  const TAU = 2 * Math.PI,
    { sin, cos, hypot, sqrt, exp, floor, abs, max, min } = Math;
  const mix = (a, b, t) => a + (b - a) * t,
    sat = (x) => min(1, max(0, x)),
    ease = (x) => sat(x) ** 2 * (3 - 2 * sat(x)),
    frac = (x) => x - Math.floor(x);
  let ctx, bg, ink, sub, blue, mint, hot, light, dark;
  const alpha = (c, a) =>
    c +
    Math.round(255 * sat(a))
      .toString(16)
      .padStart(2, '0');
  function stroke(points, col, w = 0.8, close = false, fill = '') {
    ctx.beginPath();
    let first = true;
    for (const p of points) {
      if (first) {
        ctx.moveTo(p[0], p[1]);
        first = false;
      } else ctx.lineTo(p[0], p[1]);
    }
    if (close) ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (col && w) {
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.stroke();
    }
  }
  function line(x, y, z, w, c, r) {
    stroke(
      [
        [x, y],
        [z, w],
      ],
      c,
      r,
    );
  }
  function circle(x, y, r, c, border, lw) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    if (c) {
      ctx.fillStyle = c;
      ctx.fill();
    }
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = lw || 0.8;
      ctx.stroke();
    }
  }
  function glow(x, y, r, c, a = 0.55) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, alpha(c, a));
    g.addColorStop(0.32, alpha(c, a * 0.42));
    g.addColorStop(1, alpha(c, 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function grad(x0, y0, x1, y1, ...cols) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c));
    return g;
  }
  function rect(x, y, w, h, r, c, line, lw = 0.7) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (c) {
      ctx.fillStyle = c;
      ctx.fill();
    }
    if (line) {
      ctx.strokeStyle = line;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }
  function orb(x, y, r, col, sheen = false) {
    const g = ctx.createRadialGradient(x - 0.32 * r, y - 0.4 * r, 0.04 * r, x, y, r * 1.05);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.16, light);
    g.addColorStop(0.43, col);
    g.addColorStop(0.88, alpha(col, 0.76));
    g.addColorStop(1, bg);
    circle(x, y, r, bg);
    circle(x, y, r, g, alpha(col, 0.85), 0.45);
    if (sheen) glow(x, y, r * 2.8, col, 0.24);
  }
  function seedfn(seed = 5) {
    return () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
  }
  let iris, peach, snow, rose, deep, sky;
  const PI = Math.PI,
    bell = (n) => exp(-n * n),
    wav = (t) => 0.5 + 0.5 * cos(TAU * t);
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i, n === 1 ? 0 : i / (n - 1)));
  function inkLine(p, c, w = 1, a = 1) {
    stroke(p, alpha(c, a * 0.08), w * 5);
    stroke(p, alpha(c, a * 0.19), w * 2.5);
    stroke(p, alpha(c, a), w);
  }
  function star(x, y, c, r = 1, s = 1) {
    glow(x, y, 12 * r, c, 0.51 * s);
    glow(x, y, 4 * r, c, 0.69 * s);
    circle(x, y, 1.6 * r, alpha(c, s));
    circle(x, y, 0.95 * r, alpha(snow, s));
  }
  function dust(t, seed) {
    const rand = seedfn(seed);
    for (let i = 0; i < 155; i++) {
      const x = rand() * 256,
        y = rand() * 144,
        phase = t * TAU + rand() * TAU;
      const a = sin((PI * x) / 256) * sin((PI * y) / 144);
      circle(
        x + 2 * cos(phase),
        y + 2 * sin(phase),
        0.16 + 0.35 * rand(),
        alpha(i % 3 ? sky : mint, a * (0.36 + 0.31 * sin(phase))),
      );
    }
  }
  function scene(c, id, t, isDark = true) {
    dark = isDark;
    bg = dark ? '#0c1019' : '#fafbfe';
    ink = dark ? '#cedff7' : '#254268';
    sub = dark ? '#6481a9' : '#537196';
    blue = dark ? '#4d85ff' : '#245ddb';
    mint = dark ? '#50f5ee' : '#00879e';
    hot = dark ? '#ffc372' : '#e3691a';
    light = dark ? '#f4fbff' : '#ffffff';
    iris = dark ? '#a28aff' : '#7341e1';
    rose = dark ? '#fe80b1' : '#cf3465';
    peach = dark ? '#ff9962' : '#df5a26';
    snow = dark ? '#f1ffff' : '#ffffff';
    deep = dark ? '#111f3d' : '#d8e7ff';
    sky = dark ? '#60bdff' : '#157dd3';
    ctx = c.getContext('2d');
    ctx.setTransform(c.width / 256, 0, 0, c.height / 144, 0, 0);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 144);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    t = frac(t);
    dust(t, [198, 202, 199, 203, 201][id]);
    slides[id](t);
  }
  // Forecast from the observation boundary into a fan of possible futures.
  function forecast(t) {
    const a = t * TAU,
      cut = 0.58 + 0.075 * sin(a),
      cx = 6 + 244 * cut;
    const y = (u, v = 0) =>
      72 +
      15 * v +
      28 * sin(2.1 * TAU * u - a + v * 0.8) +
      12 * cos(4 * TAU * u - 2 * a - v * 0.65) +
      5.6 * cos(8.4 * TAU * u - 4 * a + v * 0.52) +
      1.3 * sin(23 * TAU * u - 6 * a + v);
    const x = (u) => 6 + 244 * u;
    const cur = y(cut);
    glow(cx, cur, 52, mint, 0.18);
    const mesh = grad(6, 70, cx, 70, alpha(blue, 0), iris, blue, sky, mint);
    for (let k = -16; k <= 16; k++) {
      let v = k / 16,
        A = range(145, (i, u) => [x(u * cut), y(u * cut, v)]);
      ctx.globalAlpha = 0.11 + 0.36 * (1 - abs(v));
      stroke(A, mesh, 0.56);
    }
    ctx.globalAlpha = 1;
    for (let j = 0; j <= 62; j++) {
      const u = (j * cut) / 62;
      for (let k = -6; k <= 6; k++) {
        circle(
          x(u),
          y(u, k / 6),
          0.25 + 0.45 * wav(u * 2 - t),
          alpha(k % 3 ? mint : ink, (1 - abs(k) / 7) * 0.81 * ease(u * 6)),
        );
      }
    }
    for (let n = 0; n < 7; n++) {
      let v = (n - 3) / 3;
      const B = range(104, (i, u) => {
        const w = cut + u * (1 - cut);
        const h = mix(
          y(w),
          y(w, 0.86 * v) + 15 * v + 8 * sin(14 * w - a * 2 + v * 2) * v,
          ease(u * 1.3),
        );
        return [
          x(w),
          72 + Math.sign(h - 72) * min(abs(h - 72), 44 + 19 * Math.tanh((abs(h - 72) - 44) / 19)),
        ];
      });
      const c = n === 3 ? hot : n < 3 ? rose : iris;
      ctx.setLineDash(n === 3 ? [3.4, 2.4] : [1, 2.5]);
      ctx.lineDashOffset = -t * (n === 3 ? 34.8 : 21);
      stroke(B, alpha(c, n === 3 ? 1 : 0.52), n === 3 ? 1.28 : 0.75);
      ctx.setLineDash([]);
      for (let j = 0; j < 4; j++) {
        let f = frac(t + 0.25 * j + 0.066 * n);
        const p = B[floor(f * 103)];
        circle(...p, n === 3 ? 1.55 : 1, alpha(c, sin(PI * f)));
      }
    }
    const A = range(231, (i, u) => [x(u * cut), y(u * cut)]);
    stroke(A, mesh, 1.65);
    stroke(A, grad(6, 70, cx, 70, alpha(blue, 0), light, light), 0.68);
    for (let k = 0; k < 9; k++) {
      const u = frac(k / 9 + t);
      star(x(u * cut), y(u * cut), mint, 0.7, sin(PI * u));
    }
    line(cx, 9, cx, 134, grad(cx, 9, cx, 134, alpha(mint, 0), alpha(mint, 0.68), alpha(mint, 0)), 0.55);
    circle(cx, cur, 6.7 + 1.3 * sin(3 * a), null, alpha(mint, 0.68), 0.65);
    star(cx, cur, mint, 1.95);
  }
  // Attention links between token positions.
  function attention(t) {
    let phase = TAU * t;
    let x = (i) => 18 + i * 13.75,
      act = (i) => wav(i / 17 - t + 0.05) ** 14;
    const rnd = seedfn(1512);
    const at = (l, r, u, side, h) => [
      x(l + (r - l) * u),
      side > 0 ? 78 + h * sin(u * PI) ** 0.66 : 68 - h * sin(u * PI) ** 0.66,
    ];
    glow(x(8), 73, 74, iris, 0.11);
    for (let i = 0; i < 70; i++) {
      const l = floor(16 * rnd()),
        r = l + 1 + floor((16 - l) * rnd()),
        side = i % 3 === 0 ? 1 : -1;
      const height = 7 + sqrt((r - l) / 16) * (30 + 25 * rnd()) * (side === 1 ? 0.8 : 1),
        q = rnd();
      const col = side === 1 ? [iris, rose, iris][(i % 4) % 3] : [sky, blue, mint][i % 3];
      const b = 0.13 + 0.58 * wav(t - (l + r) / 34) ** 2;
      const path = range(65, (k, u) => at(l, r, u, side, height));
      stroke(path, alpha(col, b), 0.4 + 0.24 * q);
      const s = frac(q + t * (1 + (i % 2)));
      let p = at(l, r, s, side, height);
      if (i % 3) circle(...p, 0.45 + 0.6 * q, alpha(col, 0.82));
    }
    for (let i = 0; i < 6; i++) {
      const l = [0, 2, 6, 4, 9, 1][i],
        r = [14, 9, 15, 16, 14, 11][i],
        s = i > 3 ? 1 : -1,
        h = [57, 35, 43, 53, 32, 44][i],
        u = frac(t * 2 + i * 0.19),
        col = [sky, hot, mint, iris, iris, rose][i];
      let path = range(86, (k, f) => at(l, r, f, s, h));
      stroke(path, alpha(col, 0.56), 0.84);
      inkLine(
        range(33, (k, f) => at(l, r, max(0, u - 0.16 + f * 0.16), s, h)),
        col,
        1,
        sin(PI * u),
      );
      star(...at(l, r, u, s, h), col, 1.14, sin(PI * u));
    }
    for (let i = 0; i <= 16; i++) {
      const c = i < 5 ? sky : i < 10 ? mint : i < 15 ? iris : rose;
      const heat = act(i),
        k = x(i);
      const height = 11 + 6 * heat;
      const h = 73 - height / 2;
      glow(k, 73, 18, c, 0.15 + heat * 0.36);
      rect(k - 4.9, h, 9.8, height, 2.1, bg);
      rect(
        k - 4.9,
        h,
        9.8,
        height,
        2.1,
        grad(k, h, k, h + height, alpha(c, 0.74 + heat * 0.25), alpha(c, 0.12 + heat * 0.65)),
        alpha(c, 0.88),
        0.7,
      );
      for (let n = -1; n <= 1; n++)
        line(
          k + 1.9 * n,
          73 + 2.4,
          k + 1.9 * n,
          73 - 1 - 2 * sin(phase * n + i * 2),
          alpha(snow, 0.7),
          0.66,
        );
      if (heat > 0.08) star(k, h, c, 1, heat);
    }
  }
  // A bouncing sphere excites damped radial waves on a mesh.
  function membrane(t) {
    const u = frac(t * 2 + 0.28),
      bx = 128 - 46 * cos(t * TAU + 0.28 * PI),
      q = 1 - 4 * (u - 0.5) ** 2;
    const surface = (x, z) => {
      let out = 0;
      for (let k = 0; k < 3; k++) {
        const start = (t * 2 + 0.28 - u - k) * PI,
          age = u + k;
        let r = hypot(x + 46 * cos(start), z);
        out +=
          18 *
          ease(age / 0.1) *
          exp(-2.5 * age) *
          cos((r - 92 * age) * 0.16) *
          bell((r - 92 * age) / 25);
      }
      return (
        out +
        13 * bell((x - bx + 128) / 27) * bell(z / 23) * exp(-4 * q) +
        2.8 * sin(x * 0.063 + t * TAU + z * 0.026)
      );
    };
    const point = (x, z) => [128 + x + z * 0.4, 92 + z * 0.59 + surface(x, z)];
    const by = 92 - 13 - 59 * q + surface(bx - 128, 0) * exp(-2 * q);
    const C = grad(8, 0, 248, 0, alpha(iris, 0), iris, sky, mint, blue, alpha(blue, 0));
    glow(bx, 90, 47, mint, 0.19);
    for (let j = -18; j <= 18; j++) {
      const z = 2.8 * j,
        P = range(61, (i, u) => point(207 * (u - 0.5), z)),
        Q = range(61, (i, u) => point(207 * (u - 0.5), z + 2.8));
      const strip = P.concat(Q.slice().reverse());
      stroke(strip, null, 0, true, bg);
      stroke(strip, null, 0, true, alpha(blue, 0.09));
      for (let i = 0; i < 61; i++) {
        const x = 207 * (i / 60 - 0.5),
          power = bell((x - (bx - 128)) / 29) * bell(z / 31);
        stroke(
          [P[i], Q[i]],
          alpha(i % 4 ? blue : sky, 0.18 + power * 0.61 + 0.24 * wav(i / 13 + t)),
          0.53,
        );
        if (i % 2 === 0 && j % 2 === 0)
          circle(...P[i], 0.57 + power * 0.34, alpha(i < 29 ? sky : mint, 0.82));
      }
      ctx.globalAlpha = 0.31 + 0.46 * wav(j / 25);
      stroke(P, C, 0.68);
      ctx.globalAlpha = 1;
    }
    for (let j = 1; j <= 36; j++) {
      const a = j / 36,
        p = [128 - 46 * cos(a * PI), 79 - 59 * (1 - 4 * (a - 0.5) ** 2)];
      circle(...p, 0.78, alpha(hot, 0.58));
    }
    for (let i = 15; i > 0; i--) {
      let a = u - 0.009 * i;
      if (a < 0) continue;
      const p = [128 - 46 * cos((2 * t + 0.28 - 0.009 * i) * PI), 79 - 59 * (1 - 4 * (a - 0.5) ** 2)];
      circle(...p, 5.5 * (1 - i / 16), alpha(hot, 0.17 * (1 - i / 16)));
    }
    glow(bx, by, 26, peach, 0.45);
    orb(bx, by, 11.5, hot, true);
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(t * TAU * 2);
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 4.5, 0, 0, PI);
    ctx.strokeStyle = alpha(light, 0.8);
    ctx.lineWidth = 0.65;
    ctx.stroke();
    ctx.restore();
  }
  function threads(t, x0, x1, Y, sign, col1, col2, ang) {
    let wave = (u, i) => [
      mix(x0, x1, u),
      Y +
        sign *
          (1.02 - u) *
          (0.68 * sin(TAU * (u * 1.4 - t * 2) + i * 0.15) +
            0.32 * cos(TAU * (u * 2.4 - t) + i * 0.09) +
            i * 0.038) *
          39 +
        sin(i + ang) * 1.2,
    ];
    for (let i = -13; i <= 13; i++) {
      let p = range(80, (j, u) => wave(u, i));
      stroke(
        p,
        grad(x0, 0, x1, 0, alpha(col1, 0), alpha(col1, 0.44), alpha(col2, 0.59), alpha(col2, 0.22)),
        i === 0 ? 1.45 : 0.52,
      );
      if (i % 2 === 0) {
        let u = frac(i * 0.19 + sign * t * 2);
        const pos = wave(u, i);
        if (i % 4 === 0) star(...pos, col2, 0.81, sin(PI * u));
        else circle(...pos, 0.92, alpha(col1, sin(PI * u)));
      }
    }
  }
  // Project a rotating tensor lattice between two feature streams.
  function crystal(t) {
    const a = t * TAU;
    const az = a + 0.59,
      el = 0.47 + 0.17 * sin(a);
    const project = (x, y, z) => {
      const u = x * cos(az) - z * sin(az),
        v = x * sin(az) + z * cos(az),
        b = y * sin(el) + v * cos(el),
        s = 1 / (1 - b * 0.0023);
      return [128 + u * s, 72 + (y * cos(el) - v * sin(el)) * s, b];
    };
    threads(t, 2, 119, 72, 1, iris, sky, a);
    threads(t, 254, 136, 72, -1, peach, mint, -a);
    glow(128, 72, 82, blue, 0.19);
    const r = 31.5;
    const pts = [];
    for (let k = 0; k <= 8; k++) {
      const v = ((k - 4) * r) / 4;
      for (let j = 0; j <= 8; j++)
        for (let i = 0; i <= 8; i++) {
          const x = ((i - 4) * r) / 4,
            z = ((j - 4) * r) / 4;
          let p = project(x, v, z);
          let b = wav((0.33 * (i + j + k)) / 8 - 2 * t + 0.3) ** 26;
          const surface = max(abs(i - 4), abs(j - 4), abs(k - 4)) === 4;
          const c = j + k + i < 9 ? mint : j + k + i < 17 ? sky : iris;
          pts.push({ p, c, b, i, j, k, surface, x, y: v, z });
        }
    }
    pts.sort((a, b) => a.p[2] - b.p[2]);
    for (const { p, c, b, i, j, k, surface, x, y, z } of pts) {
      const d = sat(0.5 + p[2] / 87);
      let co = b > 0.67 ? hot : c;
      const amp = (surface ? 0.46 : 0.13) + b * 0.8;
      if (surface) {
        for (let h = 0; h < 3; h++) {
          const n = [i, j, k],
            a = [x, y, z],
            end = n[h] === 8;
          if (end) continue;
          const edges = n.filter((m, l) => l !== h && (m === 0 || m === 8)).length;
          if (!edges) continue;
          a[h] += r / 4;
          stroke(
            [p, project(...a)],
            alpha(co, (edges === 2 ? 0.81 : 0.14) * (0.31 + 0.84 * d)),
            edges === 2 ? 0.95 : 0.41,
          );
        }
      }
      circle(p[0], p[1], 0.4 + 0.8 * d + 0.65 * b, alpha(co, amp * (d * 0.94 + 0.46)));
      if (b > 0.7 && surface && (i + j * 7 + k * 17) % 8 === 0) star(p[0], p[1], hot, 0.81, b);
    }
    for (let k = 0; k < 3; k++) {
      const edge = (u) => {
        let v = TAU * u;
        return [128 + 101 * cos(v), 72 + 32 * cos(v) * cos(a + (k * TAU) / 3) + sin(v) * 15];
      };
      stroke(
        range(65, (i, u) => edge(u)),
        alpha(k === 0 ? mint : iris, 0.21),
        0.53,
        true,
      );
      const v = frac(t + k / 3);
      inkLine(
        range(25, (i, u) => edge(v + 0.07 * (u - 1))),
        [mint, hot, iris][k],
        0.64,
        0.52,
      );
      star(...edge(v), [mint, hot, iris][k], 1.12);
    }
  }
  // Layer activations flow to the wrist of a two-link arm.
  function assembly(t) {
    const a = TAU * t;
    const dest = [174 + 19 * cos(a), 46 + 19 * sin(a * 2)];
    const layers = [21, 52, 83, 114],
      color = [sky, blue, iris, mint];
    const y0 = 74;
    const nodes = (k, i, j) => [
      layers[k] + (i - 2) * 4.4,
      y0 + (j - 4) * [8.2, 10, 10, 8.2][k] - (i - 2) * 2.8,
    ];
    for (let k = 0; k < 4; k++) {
      const c = color[k],
        power = wav(2 * t - k / 4) ** 5;
      const frame = [nodes(k, -0.6, -0.6), nodes(k, 4.6, -0.6), nodes(k, 4.6, 8.6), nodes(k, -0.6, 8.6)];
      glow(layers[k], 74, 46, c, 0.076 + power * 0.13);
      stroke(frame, alpha(c, 0.56 + 0.4 * power), 0.68, true, alpha(deep, 0.7));
      for (let j = 0; j < 9; j++)
        for (let i = 0; i <= 4; i++) {
          let p = nodes(k, i, j),
            amp = wav(t * 2 - 0.22 * k - 0.028 * i - 0.053 * j) ** 6;
          const b = wav(0.33 * j + 0.21 * i + 0.12 * k + t);
          circle(...p, 0.56 + 0.97 * b, alpha(c, 0.44 + 0.46 * b));
          if (amp > 0.09) circle(...p, 1.48, alpha(snow, amp));
        }
      if (k < 3) {
        for (let j = 0; j < 9; j++) {
          const A = nodes(k, 4, j);
          for (let offset of [-2, 0, 2]) {
            if (j + offset < 0 || j + offset > 8) continue;
            const B = nodes(k + 1, 0, j + offset);
            const u = frac(2 * t - 0.22 * k - 0.053 * j - 0.112) / 0.108;
            const on = offset === 2 * (((j + k) % 3) - 1) && u < 1;
            stroke([A, B], alpha(c, on ? 0.96 : offset ? 0.28 : 0.43), on ? 0.76 : 0.5);
            if (on) star(mix(A[0], B[0], u), mix(A[1], B[1], u), c, 0.65);
          }
        }
      }
    }
    const root = [221, 115],
      wrist = [dest[0] + 6, dest[1] + 19];
    for (let j = 0; j < 9; j++) {
      const A = nodes(3, 4, j);
      const path = (v) => [
        mix(A[0], wrist[0] - 5, v),
        mix(A[1], wrist[1], v) - sin(v * PI) * (j - 4) * 1.1,
      ];
      const c = j === 4 ? hot : j % 2 ? mint : iris;
      stroke(
        range(41, (i, u) => path(u)),
        alpha(c, j === 4 ? 0.83 : 0.49),
        j === 4 ? 0.82 : 0.64,
      );
      const u = frac(2 * t - 0.22 * 3 - 0.053 * j - 0.112) * 2.3;
      if (u < 1) star(...path(u), c, j === 4 ? 1.12 : 0.79, sin(PI * u));
    }
    const dx = wrist[0] - root[0],
      dy = wrist[1] - root[1],
      d = hypot(dx, dy),
      L = 45,
      h = sqrt(max(0, L * L - (d * d) / 4));
    const elbow = [(root[0] + wrist[0]) / 2 - (h * dy) / d, (root[1] + wrist[1]) / 2 + (h * dx) / d];
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.ellipse(218, 126, 17 + 5 * i, 3 + 1.5 * i, 0, 0, TAU);
      ctx.strokeStyle = alpha(sky, 0.55 - i * 0.12);
      ctx.lineWidth = 0.55;
      ctx.stroke();
    }
    rect(201, 120, 36, 6, 2, deep, ink, 1);
    rect(206, 114, 26, 6, 2, bg, sub, 0.9);
    for (const [p, q, r] of [
      [root, elbow, 13],
      [elbow, wrist, 10],
    ]) {
      const pt = (u) => [mix(p[0], q[0], u), mix(p[1], q[1], u)];
      stroke([p, q], ink, r);
      stroke([p, q], bg, r - 2);
      stroke([p, q], sub, r - 4);
      stroke([pt(0.26), pt(0.73)], deep, 4);
      stroke([pt(0.29), pt(0.68)], mint, 1.1);
    }
    for (const [i, p] of [root, elbow, wrist].entries()) {
      const r = 9 - i;
      circle(...p, r, bg, ink, 1.1);
      circle(...p, r * 0.66, deep, blue, 1.3);
      circle(...p, r * 0.32, mint);
    }
    stroke([wrist, [dest[0], dest[1] + 13]], ink, 5);
    for (let f of [-1, 1]) {
      const x = dest[0],
        y = dest[1],
        s = 14 + 2 * sin(2 * a),
        p = [
          [x, y + 13],
          [x + f * 10, y + 13],
          [x + f * s, y + 7],
          [x + f * s, y + 1],
        ];
      stroke(p, bg, 4);
      stroke(p, ink, 2.4);
      stroke([p[2], p[3]], hot, 1.5);
    }
    glow(...dest, 26, hot, 0.38);
    orb(...dest, 8.7, hot, true);
    ctx.save();
    ctx.translate(...dest);
    ctx.rotate(a * 2);
    for (let j = 0; j < 2; j++) {
      ctx.beginPath();
      ctx.ellipse(0, 0, 12, 4, j * 1.57, 0, TAU);
      ctx.strokeStyle = alpha(light, 0.8);
      ctx.lineWidth = 0.54;
      ctx.stroke();
    }
    ctx.restore();
  }
  // Only the active scene is painted. The second canvas holds the outgoing
  // frame for the short horizontal transition.
  const panel = document.querySelector('.research');
  const stage = panel.querySelector('.research-stage');
  const canvases = stage.querySelectorAll('canvas');
  const captions = panel.querySelectorAll('#research-caption span');
  const slides = [forecast, crystal, attention, assembly, membrane];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 900px)');
  const duration = 6000;
  let current = 0,
    elapsed = 0,
    previousTime = 0,
    request = 0;
  let active = canvases[0];
  let playing = !reduced.matches,
    visible = false;

  function place() {
    const host = document.querySelector(compact.matches ? '.bio' : '.profile');
    if (panel.parentElement !== host) host.append(panel);
  }

  function draw() {
    const progress = elapsed / duration;
    const night = document.documentElement.dataset.theme === 'dark';
    scene(active, current, progress, night);
  }

  function shift(direction) {
    const outgoing = active;
    captions[current].hidden = true;
    current = (current + direction + slides.length) % slides.length;
    captions[current].hidden = false;
    elapsed = 0;
    active = outgoing === canvases[0] ? canvases[1] : canvases[0];
    active.hidden = false;
    draw();
    if (stage.getAnimations) {
      for (const canvas of canvases) {
        for (const animation of canvas.getAnimations()) animation.cancel();
      }
    }
    if (reduced.matches || !active.animate) {
      outgoing.hidden = true;
      return;
    }
    const options = { duration: 520, easing: 'cubic-bezier(.4,0,.15,1)', fill: 'forwards' };
    const offset = (n) => ({ transform: 'translateX(' + n + '%)' });
    active.animate([offset(direction * 100), offset(0)], options);
    const exit = outgoing.animate([offset(0), offset(-direction * 100)], options);
    exit.onfinish = () => {
      if (active !== outgoing) outgoing.hidden = true;
    };
  }

  function tick(now) {
    if (now - previousTime >= 1000 / 30) {
      elapsed += Math.min(100, now - previousTime);
      previousTime = now;
      if (elapsed >= duration) shift(1);
      else draw();
    }
    request = requestAnimationFrame(tick);
  }

  function refresh() {
    cancelAnimationFrame(request);
    stage.classList.toggle('paused', !playing);
    stage.setAttribute('aria-label', playing ? stage.dataset.pause : stage.dataset.play);
    draw();
    if (playing && visible && !document.hidden) {
      previousTime = performance.now();
      request = requestAnimationFrame(tick);
    }
  }

  for (const button of panel.querySelectorAll('[data-shift]')) {
    button.addEventListener('click', () => shift(Number(button.dataset.shift)));
  }
  panel.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    shift(event.key === 'ArrowLeft' ? -1 : 1);
  });

  // A horizontal swipe should not also toggle playback on release.
  let startX = null;
  let dragged = false;
  stage.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    dragged = false;
    startX = event.clientX;
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointercancel', () => { startX = null; });
  stage.addEventListener('pointerup', (event) => {
    if (!event.isPrimary || startX === null) return;
    const distance = startX - event.clientX;
    startX = null;
    dragged = Math.abs(distance) > 10;
    if (Math.abs(distance) > 30) shift(Math.sign(distance));
  });
  stage.addEventListener('click', (event) => {
    if (dragged && event.detail) return;
    playing = !playing;
    refresh();
  });

  place();
  panel.hidden = false;
  refresh();
  compact.addEventListener('change', place);
  reduced.addEventListener('change', () => {
    playing = !reduced.matches;
    refresh();
  });
  document.addEventListener('visibilitychange', refresh);
  new MutationObserver(draw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(panel);
})();
