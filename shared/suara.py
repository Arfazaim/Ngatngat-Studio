"""Pustaka suara horor, disintesis dari kode (tanpa berkas unduhan).

Di audio.py episode:
    sys.path.insert(0, '../../shared'); from suara import *
    mix = Mix(DUR); mix.put(12.5, stinger(), .9); mix.simpan('out/sfx.wav')
python shared/suara.py  -> cek semua suara + shared/out/contoh-suara.wav
"""
import wave
from pathlib import Path
import numpy as np

SR = 44100
rng = np.random.default_rng(13)

def _t(d): return np.arange(int(SR * d)) / SR
def _noise(d): return rng.standard_normal(int(SR * d))
def _band(x, lo, hi):
    f = np.fft.rfft(x); hz = np.fft.rfftfreq(len(x), 1 / SR); f[(hz < lo) | (hz > hi)] = 0
    return np.fft.irfft(f, len(x))
def _sine(f): return np.sin(2 * np.pi * np.cumsum(f) / SR)
def _fade(x, a=.01, r=.08):
    na, nr = max(1, int(SR * a)), max(1, int(SR * r)); e = np.ones(len(x))
    e[:na] *= np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return x * e
def _norm(x, p=.8): return x * p / max(1e-9, np.abs(x).max())
def _taruh(x, at, y):
    i = int(at * SR); n = min(len(y), len(x) - i)
    if n > 0: x[i:i + n] += y[:n]

# ---------- suasana (panjang bebas) ----------
def dengung(d=6):  # nada rendah yang bikin tidak tenang
    t = _t(d); x = sum(np.sin(2 * np.pi * f * t) for f in (55, 58.3, 82.6)) * (.8 + .2 * np.sin(2 * np.pi * .23 * t))
    return _fade(_norm(x, .5), 1, 1)
def angin(d=6):
    t = _t(d); return _fade(_norm(_band(_noise(d), 150, 700) * (.55 + .45 * np.sin(2 * np.pi * .17 * t + 1)), .6), 1, 1)
def jangkrik(d=6):
    t = _t(d); return _fade(np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 31 * t) > .3) * (np.sin(2 * np.pi * 2.3 * t) > 0) * .3, .3, .3)

# ---------- kejadian ----------
def _duk(f=62, d=.18): return _sine(np.linspace(f * 1.6, f, int(SR * d))) * np.exp(-_t(d) * 22)
def detak(n=4, jeda=.85):  # detak jantung
    x = np.zeros(int(SR * (n * jeda + .3)))
    for i in range(n): _taruh(x, i * jeda, _duk()); _taruh(x, i * jeda + .22, _duk(52) * .7)
    return _norm(x)
def ketuk(n=3, jeda=.42):  # ketukan pintu kayu
    x = np.zeros(int(SR * (n * jeda + .3))); t = _t(.2)
    for i in range(n): _taruh(x, i * jeda, (np.sin(2 * np.pi * 180 * t) + _band(_noise(.2), 200, 1500) * .6) * np.exp(-t * 35))
    return _norm(x)
def kentongan(n=6, jeda=.3):
    x = np.zeros(int(SR * (n * jeda + .4))); t = _t(.35)
    for i in range(n): _taruh(x, i * jeda, (np.sin(2 * np.pi * 520 * t) + .5 * np.sin(2 * np.pi * 1310 * t)) * np.exp(-t * 18))
    return _norm(x)
def derit(d=1.4):  # pintu berderit
    t = _t(d); f = 190 + 110 * t / d + 25 * np.sin(2 * np.pi * 3 * t); p = np.cumsum(f) / SR
    return _fade(_norm(_band((p % 1) - .5, 300, 3000) * (.4 + .6 * np.abs(np.sin(2 * np.pi * 9 * t))), .6), .08, .2)
def langkah(n=5, jeda=.55):
    x = np.zeros(int(SR * (n * jeda + .3)))
    for i in range(n): _taruh(x, i * jeda, _band(_noise(.16), 80, 900) * np.exp(-_t(.16) * 28))
    return _norm(x, .7)
def bisik(d=1.6):  # bisikan tanpa kata
    t = _t(d); suku = np.clip(np.sin(2 * np.pi * 3.7 * t) + .3 * np.sin(2 * np.pi * 6.1 * t), 0, None)
    return _fade(_norm((_band(_noise(d), 900, 1800) + _band(_noise(d), 2500, 3800)) * suku, .5), .2, .3)
def tawa(n=9):  # tawa melengking menjauh (kuntilanak)
    x = np.zeros(int(SR * (n * .19 + 1.2)))
    for i in range(n):
        d = .17; f = np.linspace(1150 - i * 45, 820 - i * 40, int(SR * d)) * (1 + .04 * np.sin(2 * np.pi * 11 * _t(d)))
        _taruh(x, i * .19, _fade((_sine(f) + .35 * _sine(2 * f)) * (1 - i / (n + 2)), .02, .06))
    for k, g in ((.23, .35), (.51, .18)):  # gema
        s = int(SR * k); x[s:] += x[:-s].copy() * g
    return _norm(x, .6)
def geram(d=1.8):  # genderuwo
    t = _t(d); p = np.cumsum(58 + 9 * np.sin(2 * np.pi * 1.7 * t)) / SR
    return _fade(_norm(_band(((p % 1) - .5) + .35 * _noise(d), 40, 600) * (.6 + .4 * np.sin(2 * np.pi * 23 * t))), .25, .4)
def lompat(n=3, jeda=.98):  # pocong; jeda sama dengan lompatan di hantu.js
    x = np.zeros(int(SR * (n * jeda + .3)))
    for i in range(n): _taruh(x, i * jeda, _duk(48, .25) + _band(_noise(.25), 100, 500) * np.exp(-_t(.25) * 25) * .4)
    return _norm(x)
def api(d=2):  # banaspati
    x = _band(_noise(d), 100, 1200) * .6
    for i in rng.integers(0, len(x) - 200, int(d * 45)): x[i:i + 200] += _noise(.01)[:200] * np.exp(-np.arange(200) / 30) * 4
    return _fade(_norm(x, .7), .2, .4)
def setrum(d=.8):  # lampu berkedip
    t = _t(d); putus = np.repeat(rng.random(int(d * 14) + 1) > .5, SR // 14 + 1)[:len(t)]
    return _fade(_norm((np.sign(np.sin(2 * np.pi * 100 * t)) * .4 + _band(_noise(d), 2000, 7000)) * putus, .45), .005, .03)
def lewat(d=.8):  # bayangan melintas
    t = _t(d); return _norm(_band(_noise(d), 120, 900) * np.sin(np.pi * t / d) ** 3)
def stinger(d=1.6):  # hentakan saat hantu muncul tiba-tiba
    t = _t(d); x = sum(_sine(np.full(len(t), f) * (1 + .03 * t)) for f in (466, 494, 740, 1109)) * np.exp(-t * 2.4)
    x += _band(_noise(d), 1000, 8000) * np.exp(-t * 14) * 3; _taruh(x, 0, _duk(45, .5) * 4)
    return _fade(_norm(x, .95), .002, .2)
def jeritan(d=1.1):  # jumpscare: jeritan serak + dentum
    t = _t(d); f = np.interp(t, [0, .08, d], [500, 1500, 1050]) * (1 + .05 * np.sin(2 * np.pi * 31 * t))
    x = sum(np.sign(_sine(f * k)) / (i + 1) for i, k in enumerate((1, 1.06, 1.93))) * .5 + _band(_noise(d), 1500, 7000) * 1.2
    x *= np.exp(-t * 1.8); _taruh(x, 0, _duk(48, .5) * 4)
    return _fade(_norm(x, .95), .002, .15)
def tetes(n=4, jeda=.9):
    x = np.zeros(int(SR * (n * jeda + .3)))
    for i in range(n): _taruh(x, i * jeda, _sine(np.linspace(900, 1700, int(SR * .07))) * np.exp(-_t(.07) * 45))
    return _norm(x, .5)
def lolong(d=2.6):  # anjing melolong di kejauhan
    f = np.interp(_t(d), [0, .5, 1.6, d], [320, 620, 590, 360]) * (1 + .012 * np.sin(2 * np.pi * 5.5 * _t(d)))
    return _fade(_norm(_sine(f) + .3 * _sine(2 * f) + .12 * _sine(3 * f), .4), .3, .8)

def pop(f=420):  # pantat mengembang
    d = .16; return _fade(_norm(_sine(np.linspace(f, f * 2.4, int(SR * d))) * np.exp(-_t(d) * 14)), .005, .05)
def arus(d=4):  # air deras
    t = _t(d); return _fade(_norm(_band(_noise(d), 250, 3500) * (.7 + .3 * np.sin(2 * np.pi * 1.3 * t) * np.sin(2 * np.pi * 7 * t)), .6), .3, .5)

SEMUA = [pop, arus, dengung, angin, jangkrik, detak, ketuk, kentongan, derit, langkah, bisik, tawa, geram, lompat, api, setrum, lewat, stinger, tetes, lolong, jeritan]

class Mix:
    def __init__(self, dur): self.x = np.zeros(int(SR * dur))
    def put(self, at, bunyi, gain=1.0): _taruh(self.x, at, bunyi * gain)
    def simpan(self, path, volume=.7):
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        with wave.open(str(path), 'wb') as f:
            f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR)
            f.writeframes((np.clip(self.x * volume, -1, 1) * 32767).astype(np.int16).tobytes())

if __name__ == '__main__':
    bunyi = [(f.__name__, f()) for f in SEMUA]
    for nama, b in bunyi: assert np.isfinite(b).all() and .05 < np.abs(b).max() <= 1, nama
    m = Mix(sum(len(b) / SR + .6 for _, b in bunyi)); at = 0
    for i, (nama, b) in enumerate(bunyi, 1):
        m.put(at, b); print(f'{i:2d}. {int(at // 60)}:{at % 60:04.1f}  {nama}'); at += len(b) / SR + .6
    m.simpan(Path(__file__).parent / 'out' / 'contoh-suara.wav')
