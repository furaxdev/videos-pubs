#!/usr/bin/env python3
"""Génère le site des ressources FuraxDev (statique) dans site/dist/.
Source de vérité : tous les fichiers `ressource.json` du dépôt (un par vidéo). Lancer : python3 site/build.py
Schéma ressource.json : {"slug","mot","titre","resume","points":[...],"commandes":[{"titre","code":"cmd" ou ["cmd1","cmd2"]}] (optionnel : commandes à copier si la vidéo en montre, ex. lancer un modèle),"sources":[{"titre","url"}],"tags":[...],"date":"AAAA-MM-JJ","video":"fichier.mp4"}"""
import json, glob, os, shutil, subprocess, html, re, unicodedata, datetime
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); DIST = os.path.join(ROOT, 'site', 'dist')
E = lambda s: html.escape(str(s), quote=True)
MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']
def fdate(s):
    try: d = datetime.date.fromisoformat(s); return f'{d.day} {MOIS[d.month-1]} {d.year}'
    except Exception: return s
def norm(s): return re.sub(r'[^a-z0-9 ]+', ' ', unicodedata.normalize('NFD', str(s).lower()).encode('ascii', 'ignore').decode()).strip()
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">'
CSS = """
:root{--blue:#2f5bff;--acc:#2f5bff;--ink:#0b1020;--mut:#5a6385;--bg:#fff;--card:#fff;--line:#e3e8ff;--mist:#eef2ff;--red:#ff3b4e;--green:#12b76a}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--ink:#f3f5ff;--mut:#9aa4c8;--bg:#0a1230;--card:#111a3d;--line:#223063;--mist:#162251;--acc:#9db4ff}}
*{box-sizing:border-box;margin:0}html{-webkit-text-size-adjust:100%}
body{overflow-wrap:anywhere;font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif;background:var(--bg);color:var(--ink);line-height:1.55;min-height:100vh}
a{color:inherit;text-decoration:none}.wrap{max-width:680px;margin:0 auto;padding:0 20px 80px}
.top{display:flex;align-items:center;gap:12px;padding:8px 0}.top a{display:flex;align-items:center;gap:12px;min-height:48px;flex-wrap:wrap;min-width:0}.top a>div:last-child{min-width:0}
.mark{width:36px;height:36px;border-radius:10px;background:var(--blue);display:grid;place-items:center;color:#fff;font:800 20px Inter}
.brand{line-height:1.15}.brand b{display:block;font-weight:700;letter-spacing:-.02em}.brand span{display:block;color:var(--mut);font-size:.85em}
.badge{display:inline-block;font:600 14px Inter;color:var(--acc);letter-spacing:.01em}
h1{font:800 clamp(30px,7vw,44px)/1.08 Inter;letter-spacing:-.04em;margin:10px 0 12px}
.sub{color:var(--mut);font-size:17px}
.search{margin:26px 0 8px;position:relative}
.search input{width:100%;padding:16px 18px 16px 48px;font:500 17px Inter;color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:16px;outline:none;transition:.15s}
.search input:focus{border-color:var(--blue);box-shadow:0 0 0 4px rgba(47,91,255,.15)}
.search svg{position:absolute;left:16px;top:50%;transform:translateY(-50%);width:20px;height:20px;stroke:var(--mut);fill:none;stroke-width:2.2;stroke-linecap:round}
.lab{margin:34px 0 12px;font:700 13px Inter;letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}
.card{display:flex;gap:16px;align-items:center;padding:14px;background:var(--card);border:2px solid var(--line);border-radius:20px;margin-bottom:12px;transition:.15s}
.card:active{transform:scale(.98);transition:.08s}
@view-transition{navigation:auto}
::view-transition-old(root){animation:vt-out .22s cubic-bezier(.4,0,1,1) both}::view-transition-new(root){animation:vt-in .42s cubic-bezier(.16,1,.3,1) both}
::view-transition-group(*){animation-duration:.45s;animation-timing-function:cubic-bezier(.16,1,.3,1)}
@keyframes vt-out{to{opacity:0;transform:translateY(-8px)}}@keyframes vt-in{from{opacity:0;transform:translateY(18px)}}
@keyframes up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.wrap>*{animation:up .55s cubic-bezier(.16,1,.3,1) both}
.wrap>*:nth-child(2){animation-delay:.04s}.wrap>*:nth-child(3){animation-delay:.08s}.wrap>*:nth-child(4){animation-delay:.12s}.wrap>*:nth-child(5){animation-delay:.16s}.wrap>*:nth-child(6){animation-delay:.2s}.wrap>*:nth-child(n+7){animation-delay:.24s}
.card{animation:up .55s cubic-bezier(.16,1,.3,1) both}.card:nth-of-type(2){animation-delay:.06s}.card:nth-of-type(3){animation-delay:.12s}.card:nth-of-type(4){animation-delay:.18s}.card:nth-of-type(n+5){animation-delay:.24s}
@media (prefers-reduced-motion:reduce){*,::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important;transition:none!important}}
.card:hover{border-color:var(--blue);transform:translateY(-1px)}
.card.hit{border-color:var(--blue);box-shadow:6px 6px 0 var(--blue)}
.card img{width:92px;height:92px;border-radius:14px;object-fit:cover;flex:none;background:var(--mist)}
.card>div{min-width:0;flex:1}@media(max-width:300px){.card{flex-direction:column;align-items:flex-start}.card .go{display:none}.card img{width:100%;height:auto;aspect-ratio:1}}.card h3{font:700 17px/1.25 Inter;letter-spacing:-.02em;margin-bottom:4px}
.card p{color:var(--mut);font-size:14.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card .mot{display:inline-block;font:700 12px 'JetBrains Mono',monospace;color:var(--acc);background:var(--mist);padding:2px 8px;border-radius:8px;margin-bottom:6px}
.card .go{margin-left:auto;color:var(--mut);font-size:22px;flex:none}
.none{padding:26px;border:2px dashed var(--line);border-radius:20px;color:var(--mut);text-align:center}
.found{color:var(--green);font:700 14px Inter;margin:6px 2px 0;min-height:20px}
footer{margin-top:50px;color:var(--mut);font-size:14px;text-align:center}
.back{display:flex;align-items:center;min-height:48px;margin:0 0 8px;color:var(--mut);font-weight:600}
.new{display:inline-block;font:700 11px 'JetBrains Mono',monospace;color:#fff;background:var(--blue);padding:2px 7px;border-radius:8px;margin-left:6px;letter-spacing:.04em;vertical-align:1px}
.pill{display:inline-block;font:700 13px 'JetBrains Mono',monospace;color:#fff;background:var(--blue);padding:3px 10px;border-radius:9px}
.meta{color:var(--mut);margin-bottom:22px}
video{width:100%;max-height:70vh;border-radius:20px;border:2px solid var(--ink);box-shadow:8px 8px 0 var(--blue);background:#000;margin:6px 0 26px}
h2{font:800 22px Inter;letter-spacing:-.03em;margin:30px 0 10px}
ol,ul{padding-left:22px}li{margin:8px 0}
.src a{color:var(--acc);font-weight:600;word-break:break-word;display:inline-block;padding:10px 0;min-height:48px}.src li{margin:6px 0}
.copy{margin-top:26px;display:inline-block;min-height:48px;font:600 15px Inter;color:var(--acc);background:var(--mist);border:0;border-radius:12px;padding:11px 18px;cursor:pointer}
.cmd{margin:14px 0}.cmd b{display:block;font:700 15px Inter;margin-bottom:6px}.cmd pre{margin:0;padding:14px 16px;background:var(--mist);border:2px solid var(--line);border-radius:14px;font:600 14.5px/1.55 'JetBrains Mono',ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}.cmd button{margin-top:8px;min-height:48px;font:600 14px Inter;color:var(--acc);background:var(--mist);border:0;border-radius:12px;padding:10px 16px;cursor:pointer}
.note{margin-top:26px;padding:14px 16px;background:var(--mist);border-radius:14px;color:var(--mut);font-size:14.5px}
"""
HEAD = lambda title, desc, extra='': f'<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{E(title)}</title><meta name="description" content="{E(desc)}"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta name="theme-color" content="#2f5bff">{FONTS}<style>{CSS}</style>{extra}</head><body><div class="wrap">'
TOP = lambda base: f'<div class="top"><a href="{base}"><div class="mark">F</div><div class="brand"><b>FuraxDev</b><span>Ressources</span></div></a></div>'
NEWJS = r'''<script>(function(){var t=new Date(),n=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate());document.querySelectorAll('[data-date]').forEach(function(e){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(e.getAttribute('data-date')||'');if(!m)return;var a=Math.round((n-Date.UTC(+m[1],m[2]-1,+m[3]))/864e5);if(a<0||a>=3)return;var b=document.createElement('span');b.className='new';b.textContent='NOUVEAU';if(e.dataset.new){e.appendChild(b)}else{var o=e.querySelector('.mot');if(o)o.after(b)}})})()</script>'''
FOOT = '<footer>FuraxDev · ressources gratuites, accès instantané.<br>Pas de spam : juste ce que tu as demandé en commentaire.</footer></div>' + NEWJS + '</body></html>'
ICON = '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'

def thumb(res, folder, outdir):
    """vignette carrée : un fichier thumb.* du dossier, sinon une image extraite de la vidéo (ffmpeg), sinon rien."""
    for ext in ('png', 'jpg', 'jpeg', 'webp'):
        p = os.path.join(folder, f'thumb.{ext}')
        if os.path.exists(p): shutil.copy(p, os.path.join(outdir, f'thumb.{ext}')); return f'thumb.{ext}'
    v = os.path.join(folder, res.get('video', ''))
    if res.get('video') and os.path.exists(v):
        out = os.path.join(outdir, 'thumb.jpg')
        try:
            d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v]))
            at = float(res.get('thumb_at', d * .25)); subprocess.check_call(['ffmpeg', '-loglevel', 'error', '-y', '-ss', str(at), '-i', v, '-frames:v', '1', '-vf', 'crop=iw*0.9:iw*0.9:iw*0.05:ih*0.17,scale=360:360', '-q:v', '3', out])
            shutil.copy(out, os.path.join(folder, 'thumb.jpg'))   # gardée dans le dépôt : le build en ligne n'a pas besoin de ffmpeg
            return 'thumb.jpg'
        except Exception as e: print('vignette impossible :', e)
    return ''

def main():
    shutil.rmtree(DIST, ignore_errors=True); os.makedirs(DIST)
    items = []
    for f in sorted(glob.glob(os.path.join(ROOT, '**', 'ressource.json'), recursive=True)):
        if os.sep + 'site' + os.sep in f or 'node_modules' in f: continue
        r = json.load(open(f, encoding='utf-8')); r['_folder'] = os.path.dirname(f); items.append(r)
    items.sort(key=lambda r: r.get('date', ''), reverse=True)
    pub = []
    for r in items:
        slug = re.sub(r'[^a-z0-9-]+', '-', norm(r['slug']).replace(' ', '-')).strip('-'); out = os.path.join(DIST, 'r', slug); os.makedirs(out)
        th = thumb(r, r['_folder'], out); vid = ''
        mf = os.path.join(r['_folder'], 'miniature.jpg')
        if os.path.exists(mf): shutil.copy(mf, os.path.join(out, 'miniature.jpg'))
        if r.get('video') and os.path.exists(os.path.join(r['_folder'], r['video'])): shutil.copy(os.path.join(r['_folder'], r['video']), os.path.join(out, 'video.mp4')); vid = 'video.mp4'
        pts = ''.join(f'<li>{E(p)}</li>' for p in r.get('points', [])); srcs = ''.join(f'<li><a href="{E(s["url"])}" target="_blank" rel="noopener">{E(s["titre"])}</a></li>' for s in r.get('sources', []))
        page = HEAD(r['titre'] + ' · FuraxDev', r['resume']) + TOP('../../') + f'<a class="back" href="../../">← Toutes les ressources</a><span class="pill">{E(r["mot"])}</span><span data-date="{E(r.get("date",""))}" data-new="p"></span><h1 style="view-transition-name:ti-{slug}">{E(r["titre"])}</h1><div class="meta">{E(fdate(r.get("date", "")))}</div>'
        if vid: page += f'<video style="view-transition-name:th-{slug}" src="{vid}" controls playsinline preload="metadata"{(" poster=" + chr(34) + th + chr(34)) if th else ""}></video>'
        page += f'<p class="sub">{E(r["resume"])}</p>'
        if pts: page += f'<h2>L\'essentiel</h2><ol>{pts}</ol>'
        cmds = ''
        for c in r.get('commandes', []):
            code = '\n'.join(c['code']) if isinstance(c['code'], list) else c['code']
            cmds += f'<div class="cmd"><b>{E(c["titre"])}</b><pre><code>{E(code)}</code></pre><button onclick="navigator.clipboard.writeText(this.previousElementSibling.innerText).then(()=>{{this.textContent=\'Copié ✓\'}})">Copier la commande</button></div>'
        if cmds: page += f'<h2>Commandes</h2>{cmds}'
        if srcs: page += f'<h2>Sources</h2><ul class="src">{srcs}</ul>'
        if r.get('note'): page += f'<div class="note">{E(r["note"])}</div>'
        page += '<button class="copy" onclick="navigator.clipboard.writeText(location.href).then(()=>{this.textContent=\'Lien copié ✓\'})">Copier le lien</button>' + FOOT
        open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(page)
        pub.append({'slug': slug, 'mot': r['mot'], 'titre': r['titre'], 'resume': r['resume'], 'tags': r.get('tags', []), 'date': r.get('date', ''), 'thumb': (f'r/{slug}/{th}' if th else '')})
    cards = ''.join(f'<a class="card" data-i="{i}" data-date="{p["date"]}" href="r/{p["slug"]}/">' + (f'<img src="{p["thumb"]}" alt="" loading="lazy" style="view-transition-name:th-{p["slug"]}">' if p['thumb'] else '') + f'<div><span class="mot">{E(p["mot"])}</span><h3 style="view-transition-name:ti-{p["slug"]}">{E(p["titre"])}</h3><p>{E(p["resume"])}</p></div><span class="go">→</span></a>' for i, p in enumerate(pub))
    js = """
const DATA=%s;const $=s=>document.querySelector(s);
const n=s=>s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ').trim();
const cards=[...document.querySelectorAll('.card')],inp=$('#q'),found=$('#found'),none=$('#none');
function run(){const q=n(inp.value);let shown=0,exact=-1;
 cards.forEach((c,i)=>{const d=DATA[i];const hay=n([d.mot,d.titre,d.resume,(d.tags||[]).join(' ')].join(' '));
  const isMot=q&&n(d.mot)===q;const ok=!q||isMot||q.split(' ').every(t=>hay.includes(t));
  c.style.display=ok?'':'none';c.classList.toggle('hit',!!isMot);if(ok)shown++;if(isMot)exact=i});
 none.style.display=shown?'none':'';found.textContent=exact>=0?'✓ Mot trouvé — appuie sur Entrée pour ouvrir':''; return exact}
inp.addEventListener('input',run);
$('#f').addEventListener('submit',e=>{e.preventDefault();const x=run();const v=cards.filter(c=>c.style.display!=='none');if(x>=0)location.href=cards[x].href;else if(v.length===1)location.href=v[0].href});
const p=new URLSearchParams(location.search).get('q');if(p){inp.value=p;run()}
""" % json.dumps(pub, ensure_ascii=False)
    home = HEAD('Ressources · FuraxDev', 'Tape le mot de la vidéo et récupère la ressource gratuite.') + TOP('./') + '<span class="badge">Gratuit · Accès instantané</span><h1>Quelle ressource tu cherches ?</h1><p class="sub">Tape le mot de la vidéo (ex. HACK), ou dis avec tes mots ce que tu cherches.</p>'
    home += f'<form id="f" class="search" autocomplete="off">{ICON}<input id="q" type="search" placeholder="Ex : HACK, agents, sécurité…" enterkeyhint="search" autofocus></form><div id="found" class="found"></div><div class="lab">Toutes les ressources</div>{cards}<div id="none" class="none" style="display:none">Rien trouvé. Vérifie le mot sous la vidéo, ou écris-moi en commentaire.</div>'
    home += f'<script>{js}</script>' + FOOT
    open(os.path.join(DIST, 'index.html'), 'w', encoding='utf-8').write(home)
    open(os.path.join(DIST, 'resources.json'), 'w', encoding='utf-8').write(json.dumps(pub, ensure_ascii=False, indent=1))
    open(os.path.join(DIST, 'robots.txt'), 'w').write('User-agent: *\nAllow: /\n')
    print(f'{len(pub)} ressource(s) → {DIST}')
main()
