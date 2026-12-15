import { createMenu } from './order.js';
const $ = (id) => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// x: bitter 0 to sweet 1, y: light 0 to strong 1, c: caffeine 0 to 3, p: thousand tomans
const I = (id, fa, en, dfa, den, x, y, col, cat, c, p) => ({ id, name: { fa, en }, desc: { fa: dfa, en: den }, x, y, col, cat, c, p });
const items = [
  I('espresso', 'اسپرسو', 'Espresso', 'غلیظ و کوتاه، با ته‌مزه‌ی کاکائو.', 'Short and dense, with a cocoa finish.', 0.16, 0.9, '#35150a', 'hot', 3, 95),
  I('americano', 'آمریکانو', 'Americano', 'همون اسپرسو، ولی بلندتر و آروم‌تر.', 'The same espresso, longer and calmer.', 0.12, 0.6, '#6a3014', 'hot', 3, 105),
  I('coldbrew', 'کلدبرو', 'Cold brew', 'هجده ساعت دم‌کشیده توی آب سرد، بدون تیزی.', 'Steeped eighteen hours in cold water, no sharp edge.', 0.37, 0.76, '#4b2010', 'cold', 3, 165),
  I('cappuccino', 'کاپوچینو', 'Cappuccino', 'فوم ضخیم روی قهوه‌ی پررنگ.', 'Thick foam over strong coffee.', 0.34, 0.5, '#c98d58', 'hot', 2, 140),
  I('latte', 'لاته', 'Latte', 'شیر زیاد، قهوه‌ی ملایم.', 'Plenty of milk, gentle coffee.', 0.57, 0.6, '#e0b285', 'hot', 2, 145),
  I('mocha', 'موکا', 'Mocha', 'قهوه و شکلات تلخ، نصف‌به‌نصف.', 'Coffee and dark chocolate, half and half.', 0.64, 0.86, '#5c2413', 'hot', 2, 170),
  I('saffron', 'لاته‌ی زعفران', 'Saffron latte', 'زعفران دم‌کشیده، هل و یه قاشق عسل.', 'Bloomed saffron, cardamom and a spoon of honey.', 0.78, 0.62, '#f0a30a', 'hot', 2, 210),
  I('matcha', 'ماچا', 'Matcha', 'سبز و علفی، با شیر جو دوسر.', 'Green and grassy, with oat milk.', 0.3, 0.26, '#7ba428', 'hot', 2, 185),
  I('berry', 'ماچا توت‌فرنگی', 'Strawberry matcha', 'لایه‌ی توت‌فرنگی زیر ماچای سرد.', 'A layer of strawberry under iced matcha.', 0.82, 0.36, '#e8335f', 'cold', 2, 215),
  I('tea', 'چای لاهیجان', 'Lahijan tea', 'چای بهاره، دم‌شده توی قوری چینی.', 'Spring tea brewed in a china pot.', 0.12, 0.34, '#b8400e', 'hot', 1, 70),
  I('verbena', 'به‌لیمو', 'Lemon verbena', 'برگ تازه‌ی به‌لیمو، بدون کافئین.', 'Fresh verbena leaves, caffeine free.', 0.46, 0.1, '#d6c92c', 'hot', 0, 85),
  I('hibiscus', 'چای ترش', 'Iced hibiscus', 'ترش و خنک، با برش پرتقال.', 'Sour and cold, with a slice of orange.', 0.17, 0.09, '#a80c3c', 'cold', 0, 95),
  I('lemonade', 'لیموناد نعنا', 'Mint lemonade', 'لیموی تازه، نعنا و یخ خردشده.', 'Fresh lemon, mint and crushed ice.', 0.74, 0.11, '#a9d65a', 'cold', 0, 130),
  I('banana', 'شیر موز و خرما', 'Banana date shake', 'موز رسیده و خرمای مضافتی، بدون شکر.', 'Ripe banana and Mazafati dates, no added sugar.', 0.56, 0.35, '#f6dd92', 'cold', 0, 155),
  I('cocoa', 'شکلات داغ', 'Hot chocolate', 'شکلات هفتاد درصد، تقریباً قاشقی.', 'Seventy percent chocolate, close to spoonable.', 0.89, 0.88, '#431509', 'hot', 0, 180),
];
const MOODS = { awake: (i) => i.c >= 3, cool: (i) => i.cat === 'cold', calm: (i) => i.c === 0, milk: (i) => ['cappuccino', 'latte', 'mocha', 'saffron', 'matcha', 'berry', 'banana', 'cocoa'].includes(i.id) };
const words = {
  fa: { doc: 'مزه | منوی نقشه‌ی طعم', brand: 'مزه', light: 'سبک', strong: 'غلیظ', bitter: 'تلخ و ترش', sweet: 'شیرین', awake: 'خوابم میاد', cool: 'یه چیز خنک', calm: 'بدون کافئین', milk: 'با شیر', add: 'می‌خوامش', caf: 'کافئین', temp: 'سرو', hot: 'گرم', cold: 'سرد', cafs: ['نداره', 'کم', 'متوسط', 'زیاد'], map: 'نقشه‌ی طعم. با کلیدهای جهت‌دار جابه‌جا شو.' },
  en: { doc: 'Mazeh | A café menu by flavour', brand: 'Mazeh', light: 'Light', strong: 'Intense', bitter: 'Bitter, sour', sweet: 'Sweet', awake: 'Wake me up', cool: 'Something cold', calm: 'No caffeine', milk: 'With milk', add: 'I want this', caf: 'Caffeine', temp: 'Served', hot: 'Hot', cold: 'Cold', cafs: ['None', 'Low', 'Medium', 'High'], map: 'Flavour map. Move with the arrow keys.' },
};
let act = items.find((i) => i.id === 'saffron'), mood = null;
const map = $('map'), cv = $('c'), ring = $('ring');
const M = createMenu({ key: 'mazeh', items, words, cats: { hot: { fa: 'گرم', en: 'Hot' }, cold: { fa: 'سرد', en: 'Cold' } }, onLang: () => { map.setAttribute('aria-label', M.t('map')); moods(); names(); card(); }, onChange: () => card() });
const rgb = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16) / 255), lum = (h) => { const [r, g, b] = rgb(h).map((v) => (v <= 0.04 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }, on = (h) => (lum(h) > 0.2 ? '#2b0a19' : '#ffffff');
function card() {
  const i = act, c = $('card'), mk = (t, x, cl) => { const e = document.createElement(t); if (cl) e.className = cl; e.textContent = x; return e; }, had = c.contains(document.activeElement);
  c.style.setProperty('--k', i.col); c.style.setProperty('--on', on(i.col)); const dl = document.createElement('dl'); for (const [a, b] of [['caf', M.t('cafs')[i.c]], ['temp', M.t(i.cat)]]) { const d = document.createElement('div'); d.append(mk('dt', M.t(a)), mk('dd', b)); dl.append(d); }
  let b; if (M.cart.get(i.id)) b = M.stepper(i.id); else { b = mk('button', M.t('add'), 'add'); b.type = 'button'; b.onclick = () => M.add(i.id); } c.replaceChildren(mk('h2', i.name[M.lang]), mk('p', i.desc[M.lang]), dl, mk('span', M.money(M.price(i.id)), 'pr'), b); if (had) (b.matches('button') ? b : b.querySelector('button')).focus();
}
function names() { $('names').replaceChildren(...items.map((i) => { const s = document.createElement('span'); s.textContent = i.name[M.lang]; s.style.color = on(i.col); if (!gl) s.style.cssText += `;background:${i.col};padding:10px 4px;border-radius:20px`; i.el = s; return s; })); }
function moods() { $('moods').replaceChildren(...Object.keys(MOODS).map((m) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = M.t(m); b.setAttribute('aria-pressed', mood === m); b.onclick = () => { mood = mood === m ? null : m; if (mood && !MOODS[m](act)) { const n = items.filter(MOODS[m])[0]; go(n); } moods(); wake(); }; return b; })); }

/* ---------- liquid ---------- */
const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false }); const N = items.length; let U, W = 1, H = 1, box;
if (gl) {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 R;uniform float T;uniform vec3 B[${N}];uniform vec3 C[${N}];
  void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float f=0.,s=0.;vec2 g=vec2(0.);vec3 c=vec3(0.);
   for(int i=0;i<${N};i++){vec2 d=q-B[i].xy;float a=atan(d.y,d.x),r=B[i].z*(1.+.035*sin(a*3.+T*1.1+float(i)*2.)+.025*sin(a*5.-T*.8+float(i)));float k=dot(d,d)+1.,w=r*r/k;w=w*w;f+=w;g+=-4.*d*w/k;float v=w*w;c+=C[i]*v;s+=v;}
   c/=max(s,1e-9);float e=f-1.;float px=max(length(g),1e-5);float al=clamp(e/px+.5,0.,1.);
   float h=clamp(1.-1./sqrt(max(f,1.)),0.,1.);float dome=sqrt(clamp(1.-(1.-h)*(1.-h),0.,1.));vec2 n2=-normalize(g+1e-9)*(1.-dome);vec3 n=normalize(vec3(-n2.x,-n2.y,.55+dome*.6));n.xy=-n.xy;
   vec3 L=normalize(vec3(-.45,-.75,.75));float df=.82+.3*dot(n,L);vec3 hv=normalize(L+vec3(0.,0.,1.));float sp=pow(max(dot(n,hv),0.),70.);float rim=pow(1.-dome,2.2);
   vec3 o=c*df+vec3(1.)*sp*.75+c*rim*.35+vec3(1.,.8,.88)*rim*.18*max(0.,n.y);
   float sha=0.;{float fs=0.;vec2 z=q-vec2(R.y*.008,R.y*.02);for(int i=0;i<${N};i++){vec2 d=z-B[i].xy;float w=B[i].z*B[i].z/(dot(d,d)+1.);fs+=w*w;}sha=smoothstep(.25,1.3,fs)*.2;}
   gl_FragColor=vec4(mix(vec3(.35,.04,.17),o,al),mix(sha,1.,al));}`));
  gl.linkProgram(pr); gl.useProgram(pr); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  U = Object.fromEntries(['R', 'T', 'B', 'C'].map((k) => [k, gl.getUniformLocation(pr, k)])); gl.uniform3fv(U.C, new Float32Array(items.flatMap((i) => rgb(i.col))));
}
const pt = { x: act.x, y: act.y, tx: act.x, ty: act.y };
function size() { W = map.clientWidth; H = map.clientHeight; const wide = innerWidth >= 800, d = Math.min(devicePixelRatio, 1.75); cv.width = W * d; cv.height = H * d; gl?.viewport(0, 0, cv.width, cv.height); box = wide ? { l: 110, t: 215, r: 110, b: 110 } : innerHeight < 700 ? { l: 46, t: 150, r: 46, b: 62 } : { l: 58, t: 168, r: 58, b: 84 }; box.k = Math.min(Math.sqrt((W - 50) * (H - (wide ? 170 : 115)) / N) * (wide ? 0.385 : 0.42), wide ? 92 : 60); $('names').style.setProperty('--w', `${box.k * 2}px`); $('names').style.setProperty('--fs', `${Math.min(wide ? 17 : 14, box.k * 0.32)}px`); wake(); }
const px = (x) => box.l + x * (W - box.l - box.r), py = (y) => box.t + y * (H - box.t - box.b);
items.forEach((i) => Object.assign(i, { s: 0, vx: 0, vy: 0, ox: 0, oy: 0 }));
let last = 0, idle = 0, raf = 0; const wake = () => { idle = 0; if (!raf) raf = requestAnimationFrame(frame); };
function frame(now) {
  raf = 0; if (document.hidden) return; const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; idle += dt; const ez = calm ? 1 : 1 - Math.exp(-dt * 13);
  pt.x += (pt.tx - pt.x) * ez; pt.y += (pt.ty - pt.y) * ez; const cx = px(pt.x), cy = py(pt.y), T = calm ? 0 : now / 1000, data = new Float32Array(N * 3), dpr = cv.width / W;
  items.forEach((i, n) => {
    const a = i === act, fit = !mood || MOODS[mood](i), goal = a ? 1.5 : fit ? (mood ? 1.12 : 1) : 0.42; i.vs = (i.vs || 0) + ((goal - i.s) * 120 - (i.vs || 0) * 13) * dt; i.s = calm ? goal : Math.max(0, i.s + i.vs * dt);
    const bx = px(i.x), by = py(i.y), ax = px(act.x), ay = py(act.y), dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1, push = a ? 0 : Math.max(0, 1 - d / (box.k * 3.6)) * box.k * 0.8, gx = a ? (cx - bx) * 0.22 : dx / d * push, gy = a ? (cy - by) * 0.22 : dy / d * push;
    i.ox += (gx - i.ox) * ez; i.oy += (gy - i.oy) * ez; const X = Math.min(W - box.k * 0.75, Math.max(box.k * 0.75, bx + i.ox + Math.sin(T * 0.7 + n * 1.7) * 3)), Y = by + i.oy + Math.cos(T * 0.6 + n * 2.3) * 3, r = box.k * i.s; data.set([X * dpr, Y * dpr, r * 0.86 * dpr], n * 3);
    i.X = X; i.Y = Y; i.el.className = a ? 'on' : ''; i.el.style.opacity = fit || a ? 1 : 0; i.el.style.transform = `translate(${X}px,${Y}px) translateY(-50%)`;
  });
  ring.style.transform = `translate(${cx}px,${cy}px)`; ring.style.borderColor = on(act.col); ring.style.opacity = touching ? 1 : 0;
  if (gl) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.T, T); gl.uniform3fv(U.B, data); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  if (!calm || idle < 0.5) raf = requestAnimationFrame(frame);
}
function go(i, x = i.x, y = i.y) { pt.tx = x; pt.ty = y; if (i !== act) { act = i; card(); if (navigator.vibrate && touching) navigator.vibrate(8); } wake(); }
let touching = false;
const feel = (e) => { const r = map.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, pool = items.filter((i) => !mood || MOODS[mood](i)), n = pool.reduce((a, b) => (Math.hypot(b.X - X, b.Y - Y) - (b === act ? box.k * 0.35 : 0) < Math.hypot(a.X - X, a.Y - Y) - (a === act ? box.k * 0.35 : 0) ? b : a)); go(n, (X - box.l) / (W - box.l - box.r), (Y - box.t) / (H - box.t - box.b)); };
map.addEventListener('pointerdown', (e) => { map.setPointerCapture(e.pointerId); touching = true; feel(e); }); map.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || touching) { touching = true; feel(e); } });
const off = () => { touching = false; pt.tx = act.x; pt.ty = act.y; wake(); }; map.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') off(); }); map.addEventListener('pointercancel', off); map.addEventListener('pointerleave', off);
map.addEventListener('keydown', (e) => { const v = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (e.key === 'Enter') return M.add(act.id); if (!v) return; e.preventDefault(); const c = items.filter((i) => i !== act && (!mood || MOODS[mood](i))).map((i) => { const dx = i.x - act.x, dy = i.y - act.y, f = dx * v[0] + dy * v[1]; return { i, f, s: f + Math.abs(dx * v[1] + dy * v[0]) * 2 }; }).filter((o) => o.f > 0.02).sort((a, b) => a.s - b.s)[0]; if (c) go(c.i); });
addEventListener('visibilitychange', wake); new ResizeObserver(size).observe(map); size(); M.start();
