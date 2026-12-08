# Alur Nikah 🇮🇩

**Peta visual dan checklist administrasi pernikahan Muslim melalui KUA di Indonesia.**

Situs statis, mobile-first, tanpa login, tanpa formulir NIK, dan tanpa sistem analitik. Ini **bukan aplikasi pemerintah** dan tidak mengirim permohonan nikah ke SIMKAH. Semua dokumen resmi diterbitkan/diterima oleh instansi berwenang.

> **Status: prototipe riset v0.1 (8 Desember 2026).** Substansi nasional diambil dari PMA 30/2024 dan Kepdirjen Bimas Islam 888/2026. Praktik kelurahan, jam loket, berkas tambahan, masa berlaku surat, dan kasus khusus masih harus dikonfirmasi oleh pengguna kepada KUA. Baca [Matriks Verifikasi](docs/FACT_CHECK.md).

## Fitur

- **Tab 1 — Panduan praktis:** contoh kasus WNI Muslim dewasa, pertama menikah, satu calon beda kecamatan domisili, akad di luar kantor/jam kerja. Nama calon dan daerah tidak ditampilkan.
- **Tab 2 — Peta semua jalur:** sakelar kondisi lintas kecamatan setiap calon, RT/RW bila diminta, kuasa N10, keterlambatan, usia, WNA, riwayat perkawinan, izin TNI/Polri, wali khusus, dan akad di luar negeri (ditandai belum didukung penuh).
- Kartu bergambar **SVG** dapat diklik untuk membuka detail input → instansi → output → jika ada masalah → tautan referensi.
- **Checklist terpisah per calon**, status persiapan disimpan pada `localStorage` perangkat yang digunakan. Progres dapat diekspor dan diimpor sebagai JSON.
- Pencetakan dari browser, antarmuka adaptif untuk HP, serta dasar PWA untuk akses ulang/offline setelah pernah dibuka melalui HTTPS.
- Data visual dan sumber resmi terpisah di `src/data.js`, sehingga mudah diperiksa oleh masyarakat dan pengembang.

## Cara menjalankan

Tidak ada dependensi npm dan tidak perlu database.

```bash
python3 -m http.server 8080
# buka http://localhost:8080
```

Atau:

```bash
npm test
npm run serve
```

Jangan membuka `index.html` melalui `file://` karena modul ES dan service worker perlu HTTP(S).

## Deploy ke GitHub Pages

Website ini **statis tanpa build** (HTML/CSS/JavaScript + SVG). Workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) secara otomatis menjalankan tes, mengemas berkas situs saja, dan mencoba deploy setiap ada push ke `main`. Berkas riset internal di `docs/` **tidak** masuk ke artifact publikasi.

**Aktivasi satu kali oleh admin repository:**

1. Buka [Settings → Pages](https://github.com/faiz-muttaqin/alur-nikah/settings/pages).
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
3. Jika fitur Pages tidak tersedia karena repository **private** di akun GitHub Free, pilih salah satu: ubah repo menjadi **public** (pastikan tak ada data sensitif), atau gunakan paket GitHub yang mendukung Pages pada private repo.
4. Buka **Actions → Deploy Alur Nikah to GitHub Pages** dan jalankan ulang workflow jika sebelumnya gagal, atau lakukan push baru ke `main`.
5. Periksa URL pada **Settings → Pages** setelah workflow berhasil. Situs Pages biasa **terbuka untuk publik** walaupun repository private.

Publikasi biasanya sederhana tanpa compile; GitHub menyebut perubahan bisa membutuhkan hingga **10 menit** untuk tampil. Jangan menambahkan berkas identitas, scan, NIK, atau tautan privat ke aset publik. Perubahan pada `main` memicu publikasi otomatis setelah situs diaktifkan.

## Mengapa bukan SQLite sekarang?

Tanpa akun, basis data server berisiko menambah permukaan kebocoran untuk dokumen identitas. Versi pertama hanya menyimpan status checklist (`true/false`), bukan NIK, KK, berkas scan, email, atau hasil kesehatan. `localStorage` tidak tersinkron antar HP/browser dan bisa hilang jika data situs dihapus. Karena itu tersedia ekspor/impor JSON. Rencana akun + SQLite ditulis dalam [Roadmap](docs/ROADMAP.md), dengan keamanan, RLS/otorisasi, backup, dan minimisasi data sebelum mulai implementasi.

## Dokumen proyek

- [Riset & referensi](docs/SOURCES.md) — tautan regulasi, rincian halaman, FAQ, bahan visual.
- [Spesifikasi alur](docs/FLOW_SPEC.md) — aktor, cabang, input-output, penanganan gagal.
- [Matriks verifikasi fakta](docs/FACT_CHECK.md) — tingkat keyakinan dan hal yang belum dikonfirmasi.
- [Panduan audit aset](docs/ASSETS.md) — SVG orisinal, tautan infografis yang diinspeksi, aturan lisensi.
- [Daftar pertanyaan review lapangan](docs/FIELD_REVIEW.md) — untuk memeriksa prosedur dengan KUA/kelurahan dan keluarga yang sudah menikah.
- [Roadmap & arsitektur SQLite](docs/ROADMAP.md) — prioritas selanjutnya, termasuk WNI nikah di luar negeri serta pencatatan sipil.
- [Privasi dan batasan](docs/PRIVACY.md).

## Klarifikasi istilah penting

| Istilah | Penjelasan |
|---|---|
| **N1** | Surat pengantar nikah dari desa/kelurahan. |
| **N2** | Permohonan kehendak nikah. |
| **N4** | Persetujuan kedua calon pengantin. |
| **N5** | Izin orang tua/wali dalam kondisi calon di bawah 21 tahun. |
| **N10** | Surat rekomendasi nikah dari KUA asal untuk kasus lintas kecamatan. |
| **N8** | Berita acara pemeriksaan nikah yang diproses KUA, bukan surat yang diterbitkan sendiri. |

**Waspada penomoran lama.** Lampiran Kepdirjen 473/2020 masih beredar; cek kode dan format terbaru pada KUA, terutama standar 888/2026.

## Lisensi

Kode, komposisi tampilan, dan gambar SVG **orisinal** dalam proyek ini: [MIT](LICENSE). Dokumen pemerintah/ilustrasi pihak ketiga yang hanya ditautkan **tidak** otomatis termasuk dalam lisensi MIT repo ini. Tidak ada logo Kemenag/instansi pemerintah yang disalin dan diklaim sebagai milik proyek.