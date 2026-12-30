# Cara pasang di ngatngat-Studio

1. Salin isi zip ke folder `ngatngat-Studio` (hanya menambah berkas; `AGENTS.md` dan `skills.json` tidak diubah).
2. Pastikan ada Node 18+, Python 3.9+, ffmpeg, dan `pip install numpy`.
3. Jalankan sekali: `bash .agents/packs/claude-animation-skills/kit/setup.sh` (kalau letak `kit` berbeda, sesuaikan). Di Windows: `kit/setup.ps1`. Kalau Chromium gagal terpasang, pakai Chrome yang ada: set variabel `CHROME` ke lokasi Chrome.
4. Tambahkan ke `AGENTS.md`:

       Untuk konten Ngat Ngat, baca dan ikuti .agents/skills/ngat-ngat/SKILL.md. Jangan pernah git commit.

5. Tes di Antigravity: "Sebutkan skill yang kamu baca. Lalu render still episode 001 di detik 1.2, 23, 45."

## Pembaruan 27 Des 2026: set kampung

Berkas baru/berubah: `shared/sets/kampung.js`, `shared/engine/build.py`, `episodes/_contoh-kampung/scene.js`, `.agents/skills/ngat-ngat/SKILL.md`.
Zip ini menimpa `build.py` dan `SKILL.md`. Kalau Anda pernah mengeditnya, cadangkan dulu.

Tes (tidak perlu setup ulang kalau kit lama sudah jalan):

    python3 shared/engine/build.py episodes/_contoh-kampung
    node shared/engine/render.js episodes/_contoh-kampung stills 0.5,4.5
    node shared/engine/render.js episodes/_contoh-kampung video      # -> out/silent.mp4 (tanpa suara)

Atau minta Antigravity: "Baca skill ngat-ngat, lalu render still episode _contoh-kampung."

## Pembaruan kedua 27 Des: master karakter

Berubah: `shared/sets/kampung.js`, `shared/sets/karakter.js` (baru), `shared/engine/build.py`, `SKILL.md`.
Cadangkan folder `shared/` dan `SKILL.md` dulu, karena Antigravity mungkin sudah mengubahnya. Zip ini menimpanya.

## Pembaruan ketiga 27 Des: pustaka komponen

Baru: `shared/komponen.js`, `episodes/_katalog-komponen/`. Berubah: `shared/sets/kampung.js`, `shared/engine/build.py`, `SKILL.md`. Pasang seluruh isi zip sekaligus.

## Pembaruan keempat 27 Des: hantu gelombang 1

Baru: `shared/sets/hantu.js`, `episodes/_katalog-hantu/`. Berubah: `karakter.js`, `build.py`, `SKILL.md`. Pasang seluruh isi zip sekaligus.

## Pembaruan kelima 27 Des: hantu lebih seram

Berubah: `shared/sets/hantu.js`, `shared/sets/karakter.js`, `episodes/_katalog-hantu/` (ada close-up wajah di 1.5, 2.5, 3.5, 4.5). Pasang seluruh isi zip.

## Pembaruan keenam 27 Des: hantu gelombang 2

Berubah: `shared/sets/hantu.js`, `SKILL.md`. Baru: `episodes/_katalog-hantu-2/`. Pasang seluruh isi zip.

## Pembaruan ketujuh 27 Des: lokasi malam

Baru: `shared/sets/lokasi.js`, `episodes/_katalog-lokasi/`. Berubah: `build.py`, `SKILL.md`. Pasang seluruh isi zip.

## Pembaruan kedelapan 27 Des: efek horor

Baru: `shared/sets/efek.js`, `episodes/_demo-efek/`. Berubah: `build.py`, `SKILL.md`. Pasang seluruh isi zip.

## Pembaruan kesembilan 27 Des: suara horor

Baru: `shared/suara.py`, `episodes/_demo-efek/audio.py`. Berubah: `SKILL.md`. Butuh `numpy`. Dengar semua suara: `python shared/suara.py`.

## Pembaruan kesepuluh 28 Des: komedi dan episode 002

Baru: `shared/sets/komedi.js`, `episodes/_demo-komedi/`, `episodes/002-desa-wajib-jawab/` (naskah dan potongan suara). Berubah: `build.py`, `suara.py`, `SKILL.md`. Pasang seluruh isi zip.

## Pembaruan kesebelas 28 Des: Dika, benda, episode 003

Baru: `shared/sets/benda.js`, `episodes/_katalog-benda/`, `episodes/003-jangan-keluar-magrib/`. Berubah: `karakter.js`, `build.py`, `SKILL.md`. Pasang seluruh isi zip.

## Pembaruan kedua belas 28 Des: desa kedua

Baru: `shared/sets/kampung2.js`, `episodes/_contoh-kampung2/`. Berubah: `SKILL.md`. Pakai dengan `// @set kampung2`. Pasang seluruh isi zip.

## Pembaruan ketiga belas 28 Des: tekstur tanah, daun, rumput

- Tanah: butiran, retakan halus, kerikil, daun gugur.
- Daun: urat daun, dan helai kecil di tepi tajuk pohon yang dekat kamera.
- Rumput: rumpun 5 bilah melengkung, semanggi, rumput kering.
- Berkas berubah: shared/komponen.js, shared/sets/lokasi.js, shared/sets/kampung2.js.
- Episode lama ikut berubah tampilannya. Tata letaknya tetap.

## Pembaruan keempat belas 28 Des: jumpscare, Wewe lebih seram, episode 004

Baru: `episodes/004-yang-tidak-dicari/naskah.md` (±3 menit), `episodes/_demo-jumpscare/`, fungsi `jumpscare()`, suara `jeritan()`. Berubah: `hantu.js`, `suara.py`, `SKILL.md`. Wajah Wewe di episode 003 ikut berubah. Pasang seluruh isi zip.

## Pembaruan kelima belas 29 Des: episode 005 Ronda Kelima

Baru: `episodes/005-ronda-kelima/naskah.md`. Berubah: `hantu.js` (jumpscare pocong), `SKILL.md`. Pasang seluruh isi zip.

## Pembaruan keenam belas 29 Des: mobil keluarga

Baru: fungsi `mobil` di `shared/sets/benda.js`, `episodes/_katalog-mobil/`. Berubah: `SKILL.md`. Pasang seluruh isi zip.

## Pembaruan ketujuh belas 29 Des: SUV dan detail mobil

Berubah: `shared/sets/benda.js` (tambah `suv`, `mobil` jadi abu-abu, spion, gagang, velg), `episodes/_katalog-mobil/`, `SKILL.md`. Pasang seluruh isi zip.

## Pembaruan kedelapan belas 29 Des: kit grafik

Baru: `shared/grafik.js`, `episodes/_demo-grafik/`. Berubah: `shared/engine/build.py`, `SKILL.md`. Pasang seluruh isi zip. Scene lama tidak berubah kecuali memanggil `grafik()`.

## Pembaruan kesembilan belas 30 Des: kit grafik 2

Baru: `airBening`, `softbox`, `lampuPraktis`, `uap`, depth of field, `episodes/_demo-grafik2/`. Berubah: `grafik.js`, `build.py`, `SKILL.md`. Pasang seluruh isi zip.

## Pembaruan kedua puluh 30 Des: model Innova dari berkas kamu

Baru: `shared/model/innova/`, `muatModel()`, `episodes/_katalog-innova/`. Berubah: `benda.js`, `build.py`, `SKILL.md`. Pasang seluruh isi zip.
Berkas model tidak mencantumkan pembuat atau lisensi; pastikan kamu boleh memakainya sebelum diunggah.

## Pembaruan kedua puluh satu 30 Des: modifikasi cumi darat

Baru: `cumiDarat()` di `benda.js`. Berubah: `episodes/_katalog-innova/`, `SKILL.md`. Pasang seluruh isi zip.
