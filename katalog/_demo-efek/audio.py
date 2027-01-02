# python katalog/_demo-efek/audio.py  -> out/final.mp4 (jalankan setelah render video)
import os, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, '../../shared'); from suara import *

m = Mix(6)
m.put(0, dengung(6), .6); m.put(0, jangkrik(4), .35)
m.put(.6, setrum(1.3), .6); m.put(1.3, lompat(1), .9)
m.put(2.5, lewat(.8), .9); m.put(3.4, tawa(5), .7)
m.put(4.0, setrum(1.0), .7); m.put(4.1, detak(2, .5), .9); m.put(5.0, geram(1.0), .8); m.put(5.5, stinger(.5), 1)
m.simpan('out/sfx.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/silent.mp4', '-i', 'out/sfx.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', 'out/final.mp4'], check=True)
