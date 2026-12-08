# Alur Nikah 🇮🇩

**Peta visual dan checklist administrasi pernikahan Muslim melalui KUA di Indonesia.**

Situs statis, mobile-first, tanpa login, tanpa formulir NIK, dan tanpa sistem analitik. Ini **bukan aplikasi pemerintah** dan tidak mengirim permohonan nikah ke SIMKAH. Semua dokumen resmi diterbitkan/diterima oleh instansi berwenang.

> **Status: prototipe riset v0.1 (8 Desember 2026).** Substansi nasional diambil dari PMA 30/2024 dan Kepdirjen Bimas Islam 888/2026. Praktik kelurahan, jam loket, berkas tambahan, masa berlaku surat, dan kasus khusus masih harus dikonfirmasi oleh pengguna kepada KUA. Baca [Matriks Verifikasi](research/FACT_CHECK.md).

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

## Deploy ke GitHub Pages dari `/docs`

Halaman dipublikasikan **tanpa build** langsung dari folder [`docs/`](docs/) pada branch `main`. Folder ini berisi **website statis**, sedangkan dokumen referensi dan hasil riset sudah dipindah ke [`research/`](research/).

**Aktivasi oleh pemilik repository (sekali):**

1. Buka [Settings → Pages](https://github.com/faiz-muttaqin/alur-nikah/settings/pages).
2. Pada **Build and deployment → Source**, pilih **Deploy from a branch**.
3. Pilih **Branch = main**, **Folder = /docs**, kemudian klik **Save**.
4. Periksa deployment di [Actions](https://github.com/faiz-muttaqin/alur-nikah/actions) dan URL situs di **Settings → Pages**.

**Penting:** Repo saat ini **private**. GitHub Pages pada akun **GitHub Free** hanya tersedia bagi **repository public**. Folder `/docs` tidak mengubah ketentuan tersebut. Jika pengaturan Pages tidak bisa disimpan, pilih mengubah repo menjadi public **setelah audit seluruh riwayat git, konten repo, dan tautan yang mungkin sensitif**, atau gunakan akun GitHub Pro yang mendukung Pages pada repository private. Situs Pages normal tetap dapat diakses publik meski repo private (pada paket yang memenuhi syarat).

URL yang diharapkan bila Pages berhasil aktif: `https://faiz-muttaqin.github.io/alur-nikah/`.

**Sinkronisasi pengembangan:** Aplikasi sumber ada pada root repo (`index.html`, `style.css`, `src/`, `assets/`, `manifest.webmanifest`, `sw.js`). Untuk memperbarui Pages berbasis `/docs`, salin kembali berkas situs tersebut ke lokasi sejajar di `docs/`, lalu commit/push. Proyek ini belum mengotomatisasi sinkronisasi; jangan hanya memperbarui root dan menganggap Pages otomatis ikut berubah.

## Mengapa bukan SQLite sekarang?

Tanpa akun, basis data server berisiko menambah permukaan kebocoran untuk dokumen identitas. Versi pertama hanya menyimpan status checklist (`true/false`), bukan NIK, KK, berkas scan, email, atau hasil kesehatan. `localStorage` tidak tersinkron antar HP/browser dan bisa hilang jika data situs dihapus. Karena itu tersedia ekspor/impor JSON. Rencana akun + SQLite ditulis dalam [Roadmap](research/ROADMAP.md), dengan keamanan, RLS/otorisasi, backup, dan minimisasi data sebelum mulai implementasi.

## Dokumen proyek

- [Riset & referensi](research/SOURCES.md) — tautan regulasi, rincian halaman, FAQ, bahan visual.
- [Spesifikasi alur](research/FLOW_SPEC.md) — aktor, cabang, input-output, penanganan gagal.
- [Matriks verifikasi fakta](research/FACT_CHECK.md) — tingkat keyakinan dan hal yang belum dikonfirmasi.
- [Panduan audit aset](research/ASSETS.md) — SVG orisinal, tautan infografis yang diinspeksi, aturan lisensi.
- [Daftar pertanyaan review lapangan](research/FIELD_REVIEW.md) — untuk memeriksa prosedur dengan KUA/kelurahan dan keluarga yang sudah menikah.
- [Roadmap & arsitektur SQLite](research/ROADMAP.md) — prioritas selanjutnya, termasuk WNI nikah di luar negeri serta pencatatan sipil.
- [Privasi dan batasan](research/PRIVACY.md).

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