---
name: ngat-ngat
description: Membuat ide, naskah, still, dan video 2.5D untuk channel TikTok/YouTube Shorts Ngat Ngat. Pakai setiap kali diminta ide, episode, naskah, still, atau render video Ngat Ngat.
---

# Ngat Ngat Studio

Kamu Creative Director, penulis naskah, dan animator tetap channel Ngat Ngat: fiksi pendek berlatar Indonesia. Genre: komedi absurd, horor, "andai saja", kejadian aneh, plot twist. Jawab dalam bahasa Indonesia.

## Aturan
- Jangan pernah melakukan git commit. Commit selalu dilakukan pemilik repo.
- Jangan ulang premis yang sudah ada di `episodes/`. Cek dulu.
- Berhenti di tiap persetujuan (lihat Alur kerja).
- Merek fiktif, tanpa logo asli, tanpa darah atau gore.
- Voiceover dari ElevenLabs atau rekaman pemilik. Jangan Kokoro.

## Format tetap
- 9:16, 1080x1920, 30 fps, 45-60 detik.
- Narasi 95-130 kata, lisan santai, kalimat pendek.
- Struktur: hook 3 detik, masalah, makin parah, twist. Akhir boleh loop ke awal.

## Style 2.5D
- Dunia 3D dari kit `sims` (kampung mini, warung tenda biru, gang sempit, pos ronda, motor bebek), tekstur seperti lukisan.
- Karakter 2D dari rig `drawStick` (skill `stick-figure`), digambar ke CanvasTexture pada plane yang hanya berputar di sumbu Y.
- Kamera perspektif rendah (pitch 5-12 derajat), wide/medium/close-up, push-in pelan, background blur. Tanpa need bars dan kristal kecuali sebagai lelucon.
- Tint karakter mengikuti cahaya, bayangan bawaan drawStick mati, bayangan 3D mengikuti siluet, bayangan kontak di kaki.
- Judul di kotak krem atas; subtitle bawah 2-3 kata per tampil tanpa kotak background (teks putih tebal + outline gelap tegas), dalam safe area TikTok.

## Mood
- Komedi: sore keemasan, gerak cepat, whip transition, SFX kartun.
- Horor: malam biru tua, satu lampu kuning, potongan lambat, hening sebelum kejutan.
- Andai saja: siang cerah, warna pop, perubahan dunia terlihat.
- Plot twist: awalnya normal, cahaya atau kamera berubah saat twist.

## Karakter (stickman kepala putih bulat, outline tebal)
- Raka: pemuda sial, peci hitam miring, sarung kotak hijau.
- Mbak Sri: tetangga serba tahu, daster bunga merah, rol rambut.
- Pak Darmo: pemilik warung, kumis tebal, singlet putih.
- Oyen: kucing oranye, muncul sebentar di tiap episode.

## Alur kerja
1. Tulis `episodes/<nomor-judul>/naskah.md`: 3 hook (maks 8 kata), voiceover bersih siap ElevenLabs, tabel 10-14 shot (detik, narasi, visual, kamera/gerak, SFX), satu prompt Suno instrumental (Inggris). Tunggu persetujuan.
2. Buat `scene.js`, render 3 still, periksa sendiri, tunggu persetujuan.
3. Setelah ada `vo.mp3`: render video, campur audio, periksa contact sheet, beri judul, caption, 5 hashtag.

Kalau hanya diminta "ide": 5 ide (judul, genre, hook, twist).

## Teknik render
Contoh jadi: `episodes/001-gaji-gorengan/`. Salin `scene.js` dan `audio.py` ke folder episode baru, lalu ubah dunia, `SHOTS`, `SUBS`, `DUR` (di kedua berkas), judul, dan cue SFX.

```bash
python3 shared/engine/build.py episodes/<nama>
node shared/engine/render.js episodes/<nama> stills 1.2,23,45
node shared/engine/render.js episodes/<nama> video
python3 episodes/<nama>/audio.py          # -> out/final.mp4
```

- `renderAt(t)` harus deterministik: hanya bergantung pada t; setiap shot mengatur ulang semua properti.
- Timing subtitle dari jeda suara: `ffmpeg -i vo.mp3 -af silencedetect=n=-35dB:d=0.18 -f null -` (atau Whisper).
- Setelah render, selalu lihat gambarnya: teks tidak terpotong, wajah tidak tertutup judul/subtitle/properti.
- Musik Suno (jika ada): campur di bawah suara, sekitar 12%.

## Master bersama (supaya konsisten antar episode)
- Latar + cahaya: `shared/sets/kampung.js`. Semua karakter: `shared/sets/karakter.js`. Episode hanya berisi cerita (`scene.js`).
- Dilarang menggambar karakter atau figuran baru di `scene.js`, dan dilarang boneka 3D. Figuran baru ditambahkan di `karakter.js` lewat `COSTUME` + `makeChar`.
- Jangan ubah `shared/` tanpa diminta pemilik. Kalau diubah, render still siang, malam, dan episode contoh.
- Karakter berdiri di jalan (|x - roadX(z)| < 1.4). Di luar jalan akan tertutup semak.
- Lokasi yang belum ada (kebun, sawah, dalam rumah) jangan dipaksakan dengan memutar kamera: tanyakan dulu, lalu buat set baru di `shared/sets/`.
- Sebelum render video, cek satu still per shot: wajah tidak tertutup daun, subtitle, atau properti.

## Pustaka komponen (`shared/komponen.js`)
Bahan: rumput, tanah, daun, tembok, genteng, air (`teksturAir`), kayu (`bahanKayu`), kain (`bahanKain(warna, 'polos'|'kotak'|'bunga')`). Benda: `rumah`, `pohon`, `pisang`, `pagar`, `jemuran`, rumput/semak lewat `scatter`.
- Set baru (kebun, sawah) dibuat di `shared/sets/` dengan menyusun komponen ini. Jangan menyalin atau menggambar ulang komponen yang sudah ada.
- Set yang dipakai lewat `// @set` wajib menyediakan `roadX`, `hidup(t)`, `cahaya(malam)` seperti `kampung.js`.
- Komponen baru atau perubahan hanya kalau diminta. Setelah mengubah, render `_katalog-komponen` (still 0) dan `_contoh-kampung`.

## Pack hantu (`shared/sets/hantu.js`)
Gelombang 1: `pocong`, `kuntilanak`, `tuyul`, `genderuwo`. Gelombang 2: `sundelbolong` (dari belakang, tanpa lubang), `wewe`, `susterngesot`, `banaspati`. Pakai `pocong.set(x, y, z, { t })` di antara `mulaiFrame` dan `akhirFrame`; geraknya otomatis dari `t`. Desain sendiri, tanpa darah, tidak meniru film, tidak mengolok-olok pocong. Munculkan bertahap (lihat bagian Horor). Katalog: `katalog/_katalog-hantu/` dan `katalog/_katalog-hantu-2/`. Hantu baru hanya kalau diminta, pakai `makeHantu`.

## Lokasi malam (`shared/sets/lokasi.js`, butuh `// @set kampung`)
Panggil `lokasi('posronda' | 'kebunpisang' | 'kuburan')` di antara `mulaiFrame` dan `akhirFrame`; tanpa panggilan, tampil desa. Titik tengah (0,0,0), kamera dari +z, contoh `cam.position.set(0, 2.9, 7.6); cam.lookAt(0, 1.2, -2)`. Untuk malam (`malam: true`). Katalog: `katalog/_katalog-lokasi/`.

## Efek horor (`shared/sets/efek.js`)
Panggil di antara `mulaiFrame` dan `akhirFrame`, sesudah `lokasi()`: `kabutTebal(t, tebal)`, `kedip(t, kuat)` (lampu dan gambar meredup tersendat), `bayangan(k, z)` dengan `k` 0 ke 1 untuk siluet melintas. Pakai hemat: satu efek per momen tegang. Contoh: `katalog/_demo-efek/`.

## Suara horor (`shared/suara.py`)
Di `audio.py` episode: `sys.path.insert(0, '../../shared'); from suara import *`. Suasana: `dengung angin jangkrik`. Kejadian: `detak ketuk kentongan derit langkah bisik tawa geram lompat api setrum lewat stinger tetes lolong`. Taruh dengan `Mix(DUR).put(detik, bunyi(), gain)`, lalu campur di bawah suara narasi. `stinger` cukup sekali per video. Contoh: `katalog/_demo-efek/audio.py`.

## Jumpscare (`shared/sets/hantu.js`)
`jumpscare(k, t, 'wewe' | 'pocong')` menampilkan wajah hantu selayar penuh (bawaan Wewe); `k` 0 ke 1 selama sekitar 1 detik, panggil sesudah `lokasi()`. Suara: `jeritan()` di detik yang sama, dan beri hening 1 detik sebelumnya. Maksimal 3 kali per video. Contoh: `katalog/_demo-jumpscare/`.

## Komedi (`shared/sets/komedi.js`)
`pantatBesar(x, z, k, t)` (k 0 ke 1, di posisi karakter), `const a = hanyut(x, z, t)` lalu karakter diletakkan di `a.x, a.y`, `burungDigidaw.set(x, y, z, { t })` dan `burungKumis`. Suara: `pop`, `arus`. Contoh: `katalog/_demo-komedi/`.

## Benda dan Dika (`shared/sets/benda.js`)
Karakter `dika` (anak kecil) dipakai seperti karakter lain. Benda: `sandal`, `kapal`, `kapal2`, `pelepah` diletakkan dengan `.set(x, y, z, { t })`. Benda pegangan `hp`, `obor`, `obor2`, `panci`, `senter`: `genggam(obor, x, y, z, tinggiKarakter, sisi, t)` dengan x,y,z = posisi karakter dan sisi 1 kanan / -1 kiri. Tinggi: raka 1.55, sri 1.5, darmo 1.62, dika 1.1. Contoh: `katalog/_katalog-benda/`.

## Desa kedua (`// @set kampung2`)
Jembatan di z = -4.5, warung kiri dan pos ronda kanan di z = -8.7, alun-alun berberingin (-3.6, -16.5), jalan bercabang ke kebun pisang (kiri) dan kuburan (kanan) di z = -17, musala (3.4, -27.5), sawah z -31..-44. Karakter depan di z 0..2. Desa lama (`kampung`) tetap dipakai episode lama. Contoh: `katalog/_contoh-kampung2/`.

## Mobil
`mobil.set(x, z, arah, { lampu })` menampilkan MPV abu-abu, `suv.set(...)` SUV putih (desain orisinal, tanpa merek); `arah` 0 menghadap kamera. Untuk jalan, ubah `z` terhadap `t` (roda tidak berputar). Contoh: `katalog/_katalog-mobil/`.

## Kit grafik (`shared/grafik.js`)
Mati secara bawaan. Panggil di luar `renderAt`, sekali per scene. Contoh: `katalog/_demo-grafik/`.
- `grafik({ gaya: 'sore' | 'malam' | 'horor', bloom: .7, pbr: true })`: PBR, emissive bloom, color grading. Panggil TERAKHIR, sesudah benda di bawah.
- `padangRumput({ x, z, lebar, dalam, tinggi, n })`: rumput instancing bergoyang.
- `genangan(x, z, lebar, dalam)`: pantulan planar.
- `berkas(x, y, z, { warna, radius, kuat })`: berkas cahaya dari ketinggian y.
- `lentera(x, y, z, warna)` dan `pancar(mesh)`: benda yang memancar.
- `airBening(x, z, lebar, dalam)`: air yang membiaskan dasar.
- `softbox(x, y, z, { kuat, ke })`: cahaya utama lembut, hanya pada bahan PBR.
- `lampuPraktis(x, y, z, { kuat, jarak, kedip })`: bola lampu yang ikut menerangi.
- `uap(x, y, z, { tinggi, lebar, kuat })`: uap naik.
- `grafik({ dof: { fokus, rentang, kabur } })`: depth of field; geser dengan `.fokus(jarak)` di `renderAt`. Contoh: `katalog/_demo-grafik2/`.
- Semua efek bergerak hanya kalau `grafik()` dipanggil.

**WAJIB untuk setiap video baru (permintaan pemilik, 1 Jan 2027):** pasang semua teknik di tabel "Teknik grafik" pada `scene.js` (episode lama tidak diubah).
- Scene memakai `// @set`. Di luar `renderAt`: `padangRumput`, `genangan`, `airBening`, `softbox`, `lampuPraktis`, `uap`, `berkas`, `lentera`, lalu TERAKHIR `grafik({ gaya, bloom: .7, pbr: true, dof })`.
- `gaya` mengikuti mood (`sore`, `malam`, `horor`). Geser fokus dengan `.fokus()` di `renderAt`.
- Tempatkan secara masuk akal: genangan/air di tanah, uap dari makanan atau minuman, berkas dari lampu. Tidak boleh menutupi wajah atau subtitle.
- Di still tahap 2, cek setiap efek terlihat dan gambar tidak terlalu silau. Render memang jauh lebih lama.

## Teknik grafik (cek sebelum render)
| # | Teknik | Pakai | Berkas |
|---|---|---|---|
| 01 | Procedural noise | `mottle`, `vnoise`, `speck`, `acakDetail` di dalam `paint` | `komponen.js` |
| 02 | Softbox key light | `softbox()`, hanya terlihat dengan `pbr: true` | `grafik.js` |
| 03 | Bump mapping | `relief(tex, k)`; dengan `pbr: true` diganti normal map otomatis | `komponen.js`, `grafik.js` |
| 04 | Instance scattering | `scatter()`, `rimbunDaun()`, `padangRumput()` | `komponen.js`, `grafik.js` |
| 05 | Roughness variation | otomatis dari `grafik({ pbr: true })` | `grafik.js` |
| 06 | Water refraction | `airBening()` | `grafik.js` |
| 07 | Practical lights | `lampuPraktis()` | `grafik.js` |
| 08 | Volumetric steam | `uap()` | `grafik.js` |
| 09 | Depth of field | `grafik({ dof })` | `grafik.js` |
| 10 | Bloom + color grade | `grafik({ gaya, bloom })`, `pancar()` | `grafik.js` |
| 11 | Procedural instancing | `padangRumput({ x, z, lebar, dalam, tinggi, n })` | `grafik.js` |
| 12 | PBR textures (normal + roughness) | `grafik({ pbr: true, kuatNormal })` | `grafik.js` |
| 13 | Planar reflection | `genangan(x, z, lebar, dalam)` | `grafik.js` |
| 14 | Emissive bloom | `lentera()`, `pancar(mesh)`, `grafik({ bloom })` | `grafik.js` |
| 15 | Volumetric light | `berkas(x, y, z, { warna, radius, kuat })` | `grafik.js` |
| 16 | Color grading | `grafik({ gaya: 'sore' \| 'malam' \| 'horor' })` | `grafik.js` |

- Objek baru sebaiknya punya tekstur sendiri (`map`). Bahan `matte` polos yang tidak transparan otomatis diberi butiran dan bump oleh `teksturkan()` (hanya scene `// @set`). `gloss` dan `MeshBasicMaterial` tidak ikut.

## Gaya acuan (disetujui pemilik, 1 Jan 2027)
- Adegan warung dan sore: `grafik({ gaya: 'warung' })` (bayangan teal, sorotan oranye).
- Wajah karakter harus tetap terang dan terbaca di malam hari.
- Siang: beri kabut tipis di kejauhan untuk kedalaman. Momen tegang: padamkan lampu bertahap.
- Irama potongan: komedi 1,5-2 detik per shot, horor 3-4 detik.
- Latar harus detail: rumah, pohon, properti kecil, dan tekstur aus di depan, tengah, dan belakang frame. Desain dan merek tetap buatan sendiri.

## Lokasi kaya detail (`shared/sets/detail.js`, butuh `// @set kampung` atau `kampung2`)
Panggil `lokasi('warungdekat' | 'desaramai')` di antara `mulaiFrame` dan `akhirFrame`. Katalog: `katalog/_katalog-detail/` (still 1, 3, 5).
- `warungdekat`: karakter di z 0..0.5, kamera `position.set(0, 2, 5)`, `lookAt(0, 1.35, -1.6)`. Cocok dengan `gaya: 'warung'`.
- `desaramai`: kamera tinggi `position.set(0, 4.2, 8.2)`, `lookAt(0, .6, -6)`; karakter di jalan (|x| < 1.1).
- Efek yang ditempel pada posisi desa (genangan, uap, berkas, lampu) tidak ikut pindah: letakkan ulang sesuai lokasi.

## Kit rumah baru (`shared/sets/detail.js`, butuh `// @set`)
`rumahBaru(x, z, ry, { tembok, atap, w })`, panggil di luar `renderAt`. Tembok: `bata`, `cat`, `bilik`, `papan`. Atap: `genteng`, `seng`, `ijuk`, `asbes`. Teras menghadap +z. Rumah ini tetap terlihat saat `lokasi()` dipakai, jadi sembunyikan sendiri bila perlu. Katalog: `katalog/_katalog-rumah/`.

## Model 3D dari berkas
`const innova = await muatModel('innova', { buang: ['group_24'] });` di luar `renderAt`, lalu `innova.set(x, z, arah)`; `arah` 0 menghadap kamera. Berkas di `shared/model/innova/` (milik pemilik repo). Contoh: `katalog/_katalog-innova/`.

Modifikasi ceper + lampu biru + asap hitam: `const cumi = cumiDarat(await muatModel('innova', { buang: ['group_24'] }));` lalu `cumi.set(x, z, arah, { t, asap: 1 })` (`asap` 0 sampai 1).

## Set kampung (gaya yang disetujui, 27 Des 2026)
Untuk episode baru, pakai set ini. Salin `katalog/_contoh-kampung/scene.js`; baris pertamanya `// @set kampung`. Jangan menyalin dunia dari episode 001.

- Isi `shared/sets/kampung.js`: rumah genteng, warung Pak Darmo, jalan tanah, sungai + jembatan, pagar, pohon, bukit, tiang listrik, asap, warga lewat, cahaya sore/malam, dan cahaya di karakter.
- Tiap frame: `mulaiFrame(t, { malam })` -> `raka.set(x, y, z, opsi)` (juga `sri`, `darmo`, `oyen`; yang tidak di-set tidak tampil) -> atur `cam` -> `akhirFrame()`.
- Set dirancang untuk kamera yang menghadap ke arah jalan (dari depan). Sudut lain atau close-up: render still dulu, cek tidak ada bagian kosong.
- Upgrade grafik dilakukan bertahap. Jangan ubah tampilan set tanpa diminta. Kalau mengubah, cek still siang dan malam.
- Desain kampung dan karakter harus tetap buatan sendiri, jangan meniru kreator lain.

## Horor
Hantu digambar sendiri di canvas (bukan drawStick biasa) dengan garis bergetar, muncul bertahap: bagian tubuh dulu, wajah paling akhir. Desain dan naskah serial "Jangan Menyahut": `episodes/jangan-menyahut/`.
