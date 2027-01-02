# python katalog/_demo-jumpscare/audio.py  -> out/final.mp4 (jalankan setelah render video)
import os, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, '../../shared'); from suara import *

m = Mix(3.5)
m.put(0, dengung(2.2), .5); m.put(.4, bisik(), .8)
m.put(2.3, jeritan(), 1)  # hening sebentar sebelum ini
m.simpan('out/sfx.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/silent.mp4', '-i', 'out/sfx.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', 'out/final.mp4'], check=True)
