const all = q => [...document.querySelectorAll(q)], T = window.TITLE;
// the title and Steam, from title.js
if (T.name.some(Boolean)) { for (const [q, i] of [['.t1', 0], ['.t2', 1]]) for (const e of all(q)) e.textContent = T.name[i]; document.title = T.name.filter(Boolean).join(' '); }
if (T.steam) for (const e of all('.steam')) { const a = document.createElement('a'); a.className = e.className; a.href = T.steam; a.textContent = 'Wishlist on Steam'; e.replaceWith(a); }

// the red bar goes to whatever is under the mouse or has the focus
const menu = document.getElementById('menu'), bar = menu.querySelector('.bar'); let lit = menu.querySelector('a');
const light = a => { lit.classList.remove('on'); (lit = a).classList.add('on'); bar.style.height = a.offsetHeight + 'px'; bar.style.transform = `translateY(${a.offsetTop}px)`; };
for (const a of menu.querySelectorAll('a')) for (const e of ['pointerenter', 'focus']) a.addEventListener(e, () => light(a)); light(lit); addEventListener('resize', () => light(lit)); document.fonts.ready.then(() => light(lit));

// Every clip starts by itself when it comes into view and rests when it is out of it. The line-up at the top walks in once; after that it goes round, with a flash of the camera where the film starts again
let still = matchMedia('(prefers-reduced-motion:reduce)').matches; const seen = new Set(), button = document.getElementById('pause'), upright = matchMedia('(orientation:portrait) and (max-width:820px)'), shape = () => upright.matches ? '-tall' : '';
const play = v => { if (still) return; const c = v.dataset.clip; if (c && !v.src) v.src = c + shape() + '.mp4'; v.play().catch(() => {}); };
const reel = document.getElementById('reel'), flash = document.getElementById('flash'), [walk, round] = all('#reel video'); let now = walk;
const video = e => e === reel ? now : e;
walk.onended = () => { now = round; round.classList.add('on'); walk.classList.remove('on'); if (seen.has(reel)) play(round); };
round.onended = () => { flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); setTimeout(() => { round.currentTime = 0; if (seen.has(reel)) play(round); }, 60); };
const eye = new IntersectionObserver(es => { for (const e of es) { if (e.isIntersecting) { seen.add(e.target); play(video(e.target)); } else { seen.delete(e.target); video(e.target).pause(); } } }, { rootMargin: '10% 0px' });
const load = () => { const s = 'a/line-up' + shape(); now = still ? round : walk; walk.classList.toggle('on', !still); round.classList.toggle('on', still); walk.poster = s + '-in.webp'; walk.src = s + '-in.mp4'; round.poster = s + '.webp'; round.preload = 'auto'; round.src = s + '.mp4'; for (const v of all('main video')) { v.poster = v.dataset.clip + shape() + '.webp'; v.removeAttribute('src'); } for (const e of seen) play(video(e)); };
load(); upright.addEventListener('change', load); eye.observe(reel); for (const v of all('main video')) eye.observe(v);
const say = () => { button.textContent = still ? 'Play clips' : 'Pause clips'; }; say();
button.onclick = () => { still = !still; for (const e of seen) still ? video(e).pause() : play(video(e)); say(); };
// phones that save power only start a clip after a touch
addEventListener('touchstart', () => { for (const e of seen) if (video(e).paused) play(video(e)); }, { once: true, passive: true });

// signs and boards drop, strips slide and the piglet pulls when their place comes into view. The place is watched, not the thing itself: that still hangs outside the picture
const come = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { for (const t of e.target.things) t.classList.add('in'); come.unobserve(e.target); } }, { threshold: .22 });
const places = new Map(); for (const t of all('.hang, .strip, .drag')) { t.classList.add('see'); const p = t.closest('.row') || t.closest('section, footer'); if (!places.has(p)) places.set(p, []); places.get(p).push(t); } for (const [p, l] of places) { p.things = l; come.observe(p); }
