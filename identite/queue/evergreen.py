#!/usr/bin/env python3
"""Chaîne d'une vidéo « intemporelle » au format du 30/12 (like/abonne-toi JUSTE APRÈS l'accroche, fin sur « Commente MOT »).
usage : evergreen.py <dossier daily/AAAA-MM-JJ-slug> <étape>   étapes : prep | voice | scene | mux | thumb
Le dossier contient spec.json + beats.js.
spec.json = {slug, mot, title, kicker, hook:1 (nb de phrases d'accroche avant « Moi, c'est FuraxDev »), wipes:[index dans NARR final],
             thumb:{title, logos}, logos:[...], images:[...], lines:[{say, text?, col}]}  (lines = accroche + contenu, SANS FuraxDev/like/appel)
beats.js = `const BEATS = [lt => {...}, ...]` : une fonction par phrase de spec.lines (même ordre).
Le rendu + QA : identite/qa/make.sh <dossier> <slug> (puis mux, qui lance aussi sfx.py)."""
import json, os, shutil, subprocess, sys
D = os.path.abspath(sys.argv[1]); STEP = sys.argv[2]
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); ID = f'{R}/identite'
spec = json.load(open(f'{D}/spec.json')); slug = spec['slug']; mot = spec['mot']; H = spec.get('hook', 1)
FUR = {'text': "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", 'say': "Moi, c'est FuraxDev, et ici on parle d'I A tous les jours.", 'col': 'blue', 'kind': 'furax'}
LIKE = {'text': "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", 'col': 'blue', 'kind': 'like'}
CTA = {'text': f"Commente « {mot} », et je t'envoie la ressource en message privé.", 'say': f"Commente {mot.lower()}, et je t'envoie la ressource en message privé.", 'col': 'blue', 'kind': 'cta'}
body = [dict(l) for l in spec['lines']]
for i, l in enumerate(body): l.setdefault('text', l['say']); l['beat'] = i
lines = body[:H] + [FUR, LIKE] + body[H:] + [CTA]
for l in lines: l.setdefault('say', l['text'])
def sh(*a, **k): return subprocess.run(a, check=True, **k)
def wnar(win, dur):
    json.dump({'voice': '6d3a8a05a287483ab32da9891d7f7fc9', 'speed': 1.22, 'duration': round(dur, 2),
               'lines': [{'text': l['text'], 'say': l['say'], **({'emo': l['emo']} if l.get('emo') else {}), 'start': round(a, 2), 'end': round(b, 2)} for l, (a, b) in zip(lines, win)]},
              open(f'{D}/narration.json', 'w'), ensure_ascii=False, indent=1)
def prep():
    for f in ('kit.js', 'kit2.js', 'kit3.js'): shutil.copy(f'{ID}/anim/{f}', f'{D}/{f}')
    open(f'{D}/index.html', 'w').write(f'<!doctype html><html><head><meta charset="utf-8"><title>{slug}</title><style>html,body{{margin:0;background:#000}}canvas{{display:block;height:100vh;margin:auto}}</style></head><body><canvas id="c" width="1080" height="1920"></canvas><script src="../../identite/assets/logos.js"></script><script src="../../identite/assets/images.js"></script><script src="kit.js"></script><script src="kit2.js"></script><script src="kit3.js"></script><script src="timing.js"></script><script src="scene.js"></script></body></html>')
    r = open(f'{R}/daily/2026-12-31-ladybird-windows/render.js').read().replace('ladybird-windows', slug).replace('/tmp/k-', '/tmp/e-'); open(f'{D}/render.js', 'w').write(r)
    if not os.path.exists(f'{D}/timing.js'): open(f'{D}/timing.js', 'w').write('const TIMING = null;\n')
def voice():
    prep(); win = [(i * 12, i * 12 + 11.7) for i in range(len(lines))]; wnar(win, len(lines) * 12)
    env = dict(os.environ); env.pop('REUSE', None)
    if os.environ.get('KEEP'): env['REUSE'] = '1'
    sh('python3', f'{ID}/voix/narration.py', f'{D}/narration.json', f'{D}/voix', env=env)
    info = json.load(open(f'{D}/voix/timing.json')); win = []; t = 0.0
    for k, x in enumerate(info):
        d = x['end'] - x['start']; a = t; b = a + .1 + d + (.4 if k < len(info) - 1 else .5); win.append((a, b)); t = b
    wnar(win, t); env['REUSE'] = '1'
    sh('python3', f'{ID}/voix/narration.py', f'{D}/narration.json', f'{D}/voix', env=env, stdout=subprocess.DEVNULL)
    info = json.load(open(f'{D}/voix/timing.json')); open(f'{D}/timing.js', 'w').write('const TIMING = ' + json.dumps([[x['start'], x['end']] for x in info]) + ';\n')
    print('durée', round(t, 2))
def scene():
    cfg = json.load(open(f'{D}/narration.json')); dur = cfg['duration']; C = {'red': 'C.red', 'blue': 'C.blue', 'amber': 'C.amber', 'green': 'C.green'}
    narr = ',\n'.join(f"  [{l['start']}, {l['end']}, {json.dumps(l['text'], ensure_ascii=False)}, {C[lines[i].get('col', 'blue')]}]" for i, l in enumerate(cfg['lines']))
    fi = next(i for i, l in enumerate(lines) if l.get('kind') == 'furax'); ci = len(lines) - 1
    cta = open(f'{ID}/queue/tpl_cta.js').read(); cta = cta[:cta.index('  // 10. fin')]
    cta = cta.replace('NARR[8]', f'NARR[{ci}]').replace("'REQUETE'", f"'{mot}'")
    beats_map = json.dumps([l.get('beat', -1) for l in lines])
    wipes = ','.join(f'NARR[{i}][0]' for i in spec['wipes'])
    sub = open(f'{R}/daily/2026-12-31-ladybird-windows/scene.js').read(); sub = sub[sub.index('const TIM ='):sub.index('const WIPES')]
    common = open(f'{ID}/queue/tpl_common.js').read(); common = common[common.index('function card('):]
    logos = json.dumps(spec.get('logos', [])); imgs = json.dumps(spec.get('images', []))
    out = f"""// {spec['title']} — voix Fish « Unique » (modèle gratuit), sous-titres = voix. Généré par identite/queue/evergreen.py (ne pas éditer : éditer beats.js / spec.json).
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = {dur};
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
{narr}
];
{sub}const WIPES = [{wipes}];
function scene(t, a, b, fn) {{ if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }}
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
{common}
{open(f'{D}/beats.js').read()}
const BEAT_OF = {beats_map};
function mainFrame(t) {{
  BEAT_OF.forEach((bi, i) => {{ if (bi >= 0) sc(t, i, lt => {{ ctx.translate(0, lt * 6); BEATS[bi](lt, t); }}); }});
  // FuraxDev (fondu d'entrée/sortie)
  sc(t, {fi}, lt => {{
    ctx.globalAlpha *= ease.out(seg(lt, 0, .3)); ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, {{ style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' }});
    badge(ctx, lt, {{ text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 }});
    waveform(ctx, lt, {{ x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 }});
    iconIn(ctx, lt, {{ name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 }});
  }});
  // like + abonne-toi
  sc(t, {fi + 1}, lt => {{
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, {{ cx: CX, cy: 820, delay: .1 }});
    avatars(ctx, lt, {{ cx: CX, cy: 1100, n: 5, delay: 1.0 }});
    textFx(ctx, lt, {{ style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1210, size: 34, color: C.grey, delay: 2.0, hold: 1.8, weight: 600, align: 'center' }});
  }});
{cta}  subtitles(t);
}}
function renderFrame(t) {{ ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {{}}); progress(ctx, t / DURATION); }}
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos({logos}.map(n => [n, null])), loadImages({imgs})]);
"""
    open(f'{D}/scene.js', 'w').write(out)
def mux():
    mp = f'{D}/{slug}.mp4'; tmp = f'{D}/_m.mp4'
    sh('ffmpeg', '-y', '-loglevel', 'error', '-i', mp, '-i', f'{D}/voix/voix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', tmp); os.replace(tmp, mp)
    sh('python3', f'{ID}/voix/sfx.py', D, slug)
def thumb():
    t = spec['thumb']; sh('node', f'{ID}/miniature/make.js', D, t['title'], spec['kicker'], ','.join(t.get('logos', [])), t.get('accent', '#5B86FF'))
{'prep': prep, 'voice': voice, 'scene': scene, 'mux': mux, 'thumb': thumb}[STEP]()
