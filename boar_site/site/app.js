{
const all = q => [...document.querySelectorAll(q)], T = window.TITLE;
// the title and Steam, from title.js
if (T.name.some(Boolean)) { for (const [q, i] of [['.t1', 0], ['.t2', 1]]) for (const e of all(q)) e.textContent = T.name[i]; for (const e of all('.notitle')) e.remove(); document.title = T.name.filter(Boolean).join(' '); }
if (T.steam) for (const e of all('.steam')) { const a = document.createElement('a'); a.className = e.className; a.href = T.steam; a.textContent = 'Wishlist on Steam'; e.replaceWith(a); }

// Every clip starts by itself when it comes into view and rests when it is out of it. The one at the top changes: one clip after the other
let still = matchMedia('(prefers-reduced-motion:reduce)').matches; const seen = new Set(), button = document.getElementById('pause');
// an upright phone gets the clips that were filmed upright
const upright = matchMedia('(orientation:portrait) and (max-width:820px)'), shape = () => upright.matches ? '-tall' : '';
const play = v => { if (still) return; const c = v.dataset.clip; if (c && !v.src) v.src = c + shape() + '.mp4'; v.play().catch(() => {}); };
const reel = document.getElementById('reel'), clips = ['a/stampede', 'a/pickup', 'a/hen-grenades']; let [now, next] = reel.children, at = 0;
const ready = () => { const c = clips[(at + 1) % clips.length]; next.poster = c + shape() + '.webp'; next.src = c + shape() + '.mp4'; next.preload = 'auto'; next.load(); };
const turn = () => { at = (at + 1) % clips.length; [now, next] = [next, now]; now.className = 'on'; next.className = ''; if (seen.has(reel)) play(now); setTimeout(ready, 600); };
for (const v of reel.children) { v.onended = () => { if (v === now) turn(); }; v.onerror = () => { if (v === now && v.src) turn(); }; }
const video = e => e === reel ? now : e;
const eye = new IntersectionObserver(es => { for (const e of es) { if (e.isIntersecting) { seen.add(e.target); play(video(e.target)); } else { seen.delete(e.target); video(e.target).pause(); } } }, { rootMargin: '10% 0px' });
const load = () => { now.poster = clips[at] + shape() + '.webp'; now.src = clips[at] + shape() + '.mp4'; now.addEventListener('playing', ready, { once: true }); for (const v of all('main video')) { v.poster = v.dataset.clip + shape() + '.webp'; v.removeAttribute('src'); } for (const e of seen) play(video(e)); };
load(); upright.addEventListener('change', load); eye.observe(reel); for (const v of all('main video')) eye.observe(v);
const say = () => { button.textContent = still ? 'Play clips' : 'Pause clips'; }; if (still) now.pause(); say();
button.onclick = () => { still = !still; for (const e of seen) still ? video(e).pause() : play(video(e)); say(); };
// phones that save power only start a clip after a touch
addEventListener('touchstart', () => { for (const e of seen) if (video(e).paused) play(video(e)); }, { once: true, passive: true });
}
