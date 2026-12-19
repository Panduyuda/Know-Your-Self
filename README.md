# KNOW YOUR STYLE
*Discover How You Think, Act, and Interact.*

Tes refleksi kepribadian (Dominant / Submissive / Balanced / Adaptive). HTML + CSS + JavaScript murni, tanpa backend, tanpa login, tanpa API. Tes ini untuk hiburan dan pengenalan diri, **bukan diagnosis psikologis**.

## Fitur
Landing, instruksi, 30 pertanyaan (satu per halaman, progres, Previous/Next, validasi, konfirmasi keluar), hasil dengan skor, insight, dan saran pengembangan. Share (Web Share API, fallback Clipboard), unduh kartu PNG (Canvas), progres otomatis tersimpan di LocalStorage, mobile-first, keyboard friendly, mendukung reduced-motion.

## Struktur
```
know-your-style/
├── index.html
├── style.css
├── script.js    (data, scoring, UI)
├── test.js      (unit test scoring, opsional)
└── README.md
```

## Menjalankan lokal
Buka `index.html` di browser. Tes unit: `node test.js`.

## Algoritma penilaian
- Skala 1-4. 30 butir: 15 mengukur Dominance (D), 15 mengukur Submissiveness (S), tersebar di 6 dimensi x 5 pertanyaan.
- Butir reverse: nilai = 5 - jawaban.
- Skor tiap sisi = ((rata-rata nilai - 1) / 3) x 100, dibulatkan ke bilangan bulat (0-100).
- Klasifikasi memakai skor bulat yang ditampilkan: selisih D-S >= 15 → DOMINANT; <= -15 → SUBMISSIVE; selain itu, kedua skor >= 60 → BALANCED, sisanya → ADAPTIVE. Semua kombinasi tercakup dan saling eksklusif.
- Tidak ada angka acak.

## Deploy ke GitHub Pages
1. Buat akun di github.com, lalu **New repository** (mis. `know-your-style`, Public).
2. Upload: **Add file → Upload files**, seret `index.html`, `style.css`, `script.js`, `README.md` (dan `test.js`), lalu **Commit changes**. Atau via git:
   `git init && git add . && git commit -m "Initial" && git branch -M main && git remote add origin https://github.com/USERNAME/know-your-style.git && git push -u origin main`
3. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`, **Save**.
4. Tunggu 1-2 menit; situs aktif di `https://USERNAME.github.io/know-your-style/`.
5. Memperbarui: edit/unggah ulang file ke branch `main` (atau `git push`); Pages terbarui otomatis.

Semua path relatif, jadi aman untuk project site.

## Privasi
Tidak ada nama, email, atau telepon yang diminta. Jawaban hanya di LocalStorage perangkat Anda, dihapus saat tes selesai atau diulang. Share hanya berisi tipe, dua skor, dan tautan.
