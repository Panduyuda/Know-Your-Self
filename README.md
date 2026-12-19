# KNOW YOUR SELF — Discover Your Hidden Side (21+)
*Explore Your Power. Understand Your Nature.*

Pengalaman refleksi kepribadian untuk dewasa 21+ (Dominant / Submissive / Balanced / Adaptive). HTML + CSS + JavaScript murni, tanpa backend. Bukan diagnosis psikologis dan tidak menentukan identitas atau preferensi seksual.

## Fitur
Age gate 21+ (konfirmasi mandiri, disimpan di LocalStorage), landing dark luxury, 30 pertanyaan berbasis skenario, progres tersimpan, halaman hasil per tipe, Share (Web Share API + Clipboard), unduh kartu PNG (Canvas), hapus data lokal, reduced-motion, navigasi keyboard.

## Struktur
`index.html` · `style.css` · `script.js` (data, scoring, UI) · `test.js` (unit test, opsional) · `README.md`

## Pertanyaan
18 skenario, 8 reflektif, 4 preferensi; 7 konteks (sosial, keputusan, relasi, sehari-hari, konflik, kepercayaan/batasan, inisiatif). Tiap pertanyaan punya 4 jawaban yang sama-sama masuk akal; urutan jawaban diacak per pertanyaan.

## Algoritma penilaian
Setiap jawaban mewakili satu makna dengan indikator (skala 1-4) untuk dua sumbu yang independen:

| Makna | Dominance | Submission |
|---|---|---|
| Memimpin / mengambil arah (D) | 4 | 1 |
| Mempercayakan / mengikuti (S) | 1 | 4 |
| Berbagi keduanya (B) | 3 | 3 |
| Situasional / netral (A) | 2 | 2 |

Skor = ((rata-rata - 1) / 3) x 100, dibulatkan, per sumbu (0-100). Arah terbalik (reverse) sudah tercermin dalam pemetaan makna, bukan posisi jawaban. Klasifikasi: selisih >= 15 → DOMINANT; <= -15 → SUBMISSIVE; selain itu kedua skor >= 60 → BALANCED, sisanya ADAPTIVE.

## Menjalankan & deploy
Lokal: buka `index.html`; tes: `node test.js`. Deploy: upload semua file ke root repository, lalu Settings → Pages → Deploy from a branch → `main` / `(root)`. Untuk memperbarui, upload ulang file dengan nama yang sama. Semua path relatif.

## Privasi
Tidak ada nama, email, atau telepon. Jawaban dan konfirmasi usia hanya di LocalStorage; progres dihapus saat tes selesai atau diulang; tombol di footer menghapus semuanya. Share dan kartu hanya berisi tipe dan dua skor.
