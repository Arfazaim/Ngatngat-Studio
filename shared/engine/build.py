"""python shared/engine/build.py episodes/<nama>  -> episodes/<nama>/build/index.html"""
import shutil, sys
from pathlib import Path

repo = Path(__file__).resolve().parents[2]
ep = Path(sys.argv[1]).resolve()
hits = sorted(repo.glob('.agents/**/skills/sims/template.html'))
if not hits:
    sys.exit('Skill sims tidak ditemukan di .agents/. Pasang pack claude-animation-skills.')
pack = hits[0].parents[2]
tpl = hits[0].read_text(encoding='utf-8').split('\n')
start = next(i for i, l in enumerate(tpl) if l.startswith('const W = 1080'))
end = next(i for i, l in enumerate(tpl) if l.startswith('// ------------------------------------------------------------ the Sim:'))
out = ep / 'build'
web = pack / 'skills/stick-figure/engine/template/web'
shutil.copytree(web / 'fonts', out / 'fonts', dirs_exist_ok=True)
for f in ('lib.js', 'chars.js'):
    shutil.copy(web / f, out / f)

scene = (ep / 'scene.js').read_text(encoding='utf-8')
first = scene.split('\n', 1)[0]
baca = lambda f: (repo / 'shared' / f).read_text(encoding='utf-8')
if first.startswith('// @set '):  # komponen + latar + karakter bersama
    scene = '\n'.join([baca('komponen.js'), baca('sets/' + first[8:].strip() + '.js'), baca('sets/lokasi.js'), baca('sets/efek.js'), baca('sets/karakter.js'), baca('sets/hantu.js'), baca('sets/komedi.js'), baca('sets/benda.js'), baca('grafik.js'), scene])
elif first.startswith('// @komponen'):  # pustaka komponen saja
    scene = baca('komponen.js') + '\n' + scene

html = '''<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Poppins;font-weight:600;src:url(fonts/Poppins-Bold.ttf)}
@font-face{font-family:Poppins;font-weight:700;src:url(fonts/Poppins-Bold.ttf)}
*{margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;font-family:Poppins}
#c,#ui{position:absolute;left:0;top:0;width:1080px;height:1920px}
.title{position:absolute;top:230px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#fbf0cf;color:#3a2416;font:700 62px/1 Poppins;padding:26px 44px;border-radius:26px;border:6px solid #3a2416}
.sub{position:absolute;left:90px;width:870px;top:1360px;height:170px;display:flex;align-items:center;justify-content:center;text-align:center}
.stamp{position:absolute;left:300px;top:560px;width:480px;text-align:center;font:700 108px/1.5 Poppins;color:#ffdf4a;border:12px solid #ffdf4a;border-radius:24px;background:rgba(150,20,14,.9)}
.sub span{background:rgba(20,14,22,.84);color:#fff;font:600 52px/1.3 Poppins;padding:16px 30px;border-radius:22px}
</style><canvas id="c"></canvas><div id="ui"></div>
<script type="importmap">{"imports":{"three":"./three/build/three.module.js","three/addons/":"./three/examples/jsm/"}}</script>
<script src="lib.js"></script><script src="chars.js"></script>
<script type="module">
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { Reflector } from "three/addons/objects/Reflector.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { TexturePass } from "three/addons/postprocessing/TexturePass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
await document.fonts.load('600 40px Poppins'); await document.fonts.load('700 40px Poppins');
const el = (cls, t) => { const d = document.createElement('div'); d.className = cls; d.textContent = t; document.getElementById('ui').appendChild(d); return d; };
const show = (e, on) => { e.style.display = on ? '' : 'none'; };
''' + '\n'.join(tpl[start:end]) + '\n' + scene + '</script>'
(out / 'index.html').write_text(html, encoding='utf-8')
print('OK', out / 'index.html')
